#!/usr/bin/env node
// dryrun-spec-consolidate.mjs — execute spec-consolidate.js end to end with stubbed agents.
//
// Why this exists: validate.mjs proves the script parses and obeys the runtime's rules, but
// not that its control flow is right. Everything interesting in a workflow lives in the
// wiring — what each stage returns, which results survive into the report, whether a barrier
// sits where it should — and none of that runs until agents are spawned for real, at which
// point a bug costs a full fan-out to discover.
//
// This substitutes faithful re-implementations of pipeline() and parallel() plus a stub
// agent() that answers by label, so the whole body executes in milliseconds and for free.
// It has already earned its keep twice: it caught the Correct stage returning null for a
// section with zero errors, which scored a clean draft as a failed one, and the drafters'
// unconfirmable-claim reports being dropped at the Verify stage rather than reaching the
// caller. Neither was visible to static checking.
//
//   node .claude/workflows/test/dryrun-spec-consolidate.mjs .claude/workflows/spec-consolidate.js
//
// Covers seven cases: missing args, stringified args, a survey that returns nothing, a
// normal run, failed coverage lenses, an unconfirmed correction and a failed draft.
// Section 2's stub is deliberately clean so the zero-error path stays covered.

import { readFileSync } from 'node:fs';

// Named rather than left to crash inside readFileSync — see validate.mjs for why.
if (!process.argv[2]) {
  console.error('usage: node .claude/workflows/test/dryrun-spec-consolidate.mjs <workflow script>');
  process.exit(2);
}
const src = readFileSync(process.argv[2], 'utf8').replace(/^export\s+const\s+meta\s*=/, 'const meta =');

// Faithful re-implementations of the runtime's control-flow helpers.
async function pipeline(items, ...stages) {
  return Promise.all(items.map(async (item, i) => {
    let cur = item;
    for (const st of stages) {
      try { cur = await st(cur, item, i); } catch (e) { return null; }
    }
    return cur;
  }));
}
async function parallel(thunks) {
  return Promise.all(thunks.map(async (t) => { try { return await t(); } catch { return null; } }));
}

function makeRun(agentImpl, argsValue) {
  const logs = [];
  const phases = [];
  const log = (m) => logs.push(m);
  const phase = (t) => phases.push(t);
  const fn = new Function(
    'args', 'log', 'phase', 'agent', 'parallel', 'pipeline', 'workflow', 'budget',
    '"use strict"; return (async () => {' + src + '})()',
  );
  return fn(argsValue, log, phase, agentImpl, parallel, pipeline, undefined,
    { total: null, spent: () => 0, remaining: () => Infinity })
    .then((r) => ({ result: r, logs, phases }));
}

const SECTIONS = [
  { n: 1, title: 'Overview', subject: 'what it is' },
  { n: 2, title: 'Storage', subject: 'how data is kept' },
  { n: 3, title: 'Build', subject: 'how it is built' },
];

// Section 2 is deliberately clean (zero errors) to exercise the path that used
// to return null and get scored as a failure.
const agentStub = async (prompt, opts = {}) => {
  const label = opts.label || '';
  if (label === 'survey') {
    return {
      sections: SECTIONS,
      landmarks: [{ file: 'src/app.js', lines: 3543 }],
      preserveRanges: [{ file: 'AUDIT.md', start: 1, end: 705, why: 'dated record' }],
      boundaryRisks: ['known-limitations list mixes live and resolved entries'],
    };
  }
  if (label.startsWith('draft:')) {
    const n = +label.split(':')[1];
    return {
      path: '.spec-build/section-' + n + '.md', citations: 12, crossRefs: [1, 2],
      uncertain: n === 3 ? ['old doc claims a 4-minute build; nothing in the code states it'] : [],
    };
  }
  if (label.startsWith('verify:')) {
    const n = +label.split(':')[1];
    if (n === 2) return { citationsChecked: 12, citationsBroken: 0, errors: [] };      // clean
    return {
      citationsChecked: 12, citationsBroken: 2,
      errors: [{ line: 40, currentText: 'x', replacement: 'y', why: 'stale', severity: 'stale-reference' }],
    };
  }
  if (label.startsWith('correct:')) return { applied: 1, unapplied: [], confirmed: true };
  if (label.startsWith('coverage:')) {
    return label.endsWith('lines')
      ? { verdict: 'gaps-found', checkedLines: 705,
          unrepresented: [{ file: 'AUDIT.md', start: 689, end: 705, what: 'two resolved entries', risk: 'loses-history' }] }
      : { verdict: 'complete', unrepresented: [{ file: 'AUDIT.md', start: 1, end: 2, what: 'title', risk: 'benign' }] };
  }
  return null;
};

const ARGS = { sources: ['AUDIT.md'], code: ['src/app.js'], outDir: '.spec-build', specPath: 'SPEC.md' };

// Each case asserts rather than only printing. Printing alone made this file unable to
// fail: it reported "REGRESSION CHECK ... FAIL" on stdout and still exited 0, so wiring
// it into `npm test` would have bought a green tick that means nothing.
let failed = 0;
function expect(what, cond) {
  console.log((cond ? '  PASS  ' : '  FAIL  ') + what);
  if (!cond) failed++;
}

console.log('===== CASE A: no args (should refuse cleanly, not crash) =====');
const a = await makeRun(agentStub, undefined);
console.log('  logs:', a.logs.length ? a.logs[0] : '(none)');
expect('refuses to start', a.result.started === false);
expect("reason is 'missing-args', not a crash", a.result.reason === 'missing-args');

console.log('\n===== CASE B: stringified args (host quirk) =====');
const b = await makeRun(agentStub, JSON.stringify(ARGS));
expect('a JSON string of args is parsed, not rejected', b.result.started === true);
expect('all 3 sections survive', b.result.sections && b.result.sections.length === 3);

console.log('\n===== CASE C: survey returns nothing (must stop, not draft on a guess) =====');
const c = await makeRun(async (p, o = {}) => (o.label === 'survey' ? null : agentStub(p, o)), ARGS);
expect('stops at the survey rather than drafting blind', c.result.failed === 'survey');

console.log('\n===== CASE D: normal run =====');
const d = await makeRun(agentStub, ARGS);
console.log('  phases entered:', JSON.stringify(d.phases));
console.log('  totals:', JSON.stringify(d.result.totals));
console.log('  coverage verdict:', d.result.coverage.verdict, '| gaps:', d.result.coverage.gaps.length);
console.log('  benign filtered out:', d.result.coverage.gaps.every((g) => g.risk !== 'benign'));
for (const s of d.result.sections) {
  console.log('   §' + s.n, s.title.padEnd(10), 'ok=' + s.ok, 'errs=' + s.errorsFound,
              'applied=' + s.corrections, 'cites=' + s.citationsChecked + '/' + s.citationsBroken);
}
console.log('  --- logs ---');
d.logs.forEach((l) => console.log('   ' + l));

const clean = d.result.sections.find((s) => s.n === 2);
console.log();
// The two regressions this file was written for, plus the shape of a normal run.
expect('a zero-error section is scored ok, not null', clean && clean.ok === true);
expect('unconfirmable claims reach the caller', d.logs.some((l) => l.includes('could not be confirmed')));
expect('benign coverage gaps are filtered out', d.result.coverage.gaps.every((g) => g.risk !== 'benign'));
expect('a real coverage gap survives', d.result.coverage.gaps.length === 1);
expect('every section is drafted and corrected', d.result.sections.length === 3 && d.result.sections.every((s) => s.ok));

console.log('\n===== CASE E: every coverage lens fails =====');
const e = await makeRun(async (p, o = {}) => ((o.label || '').startsWith('coverage:') ? null : agentStub(p, o)), ARGS);
expect('no lens ran, so coverage is incomplete, not complete', e.result.coverage.verdict === 'incomplete');

console.log('\n===== CASE F: a correction is reported but not confirmed =====');
const f = await makeRun(async (p, o = {}) => ((o.label || '') === 'correct:1'
  ? { applied: 0, unapplied: ['line 40 not found'], confirmed: false } : agentStub(p, o)), ARGS);
expect('an unconfirmed section is not scored ok', f.result.sections.find((s) => s.n === 1).ok === false);
expect('and it is counted as incomplete', f.result.totals.sectionsIncomplete === 1);

console.log('\n===== CASE G: a draft fails =====');
const g = await makeRun(async (p, o = {}) => ((o.label || '') === 'draft:3' ? null : agentStub(p, o)), ARGS);
expect('the failure is blamed on the draft, not on verify',
  g.result.sections.find((s) => s.n === 3).unapplied.includes('draft stage returned nothing'));

console.log('\n' + (failed ? failed + ' FAILURE(S)' : 'ALL CHECKS PASSED'));
process.exit(failed ? 1 : 0);
