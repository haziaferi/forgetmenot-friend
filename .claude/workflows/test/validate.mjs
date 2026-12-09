#!/usr/bin/env node
// validate.mjs — static checks on a Workflow script before it is ever launched.
//
// Why this exists: a workflow script is not executed until it is launched, and launching one
// spawns agents and spends tokens. The constraints it has to satisfy are easy to break
// silently — `meta` must be a pure literal, every phase used has to be declared in it, and
// the runtime forbids Date.now/Math.random/argless new Date (they would break resume), Node
// APIs, and TypeScript syntax.
//
// None of that is caught by `node --check`, which cannot even parse the file: a workflow body
// uses top-level `return`, legal only because the runtime wraps it in an async function. This
// reproduces that wrapper before parsing, then checks everything else.
//
//   node .claude/workflows/test/validate.mjs .claude/workflows/spec-consolidate.js
//
// Exits 1 naming every problem, 0 when the script is launchable.

import { readFileSync } from 'node:fs';

// Named rather than left to crash inside readFileSync: run without an argument, this
// used to exit on a Node stack trace about `path` being undefined, which says nothing
// about what it wanted.
const path = process.argv[2];
if (!path) {
  console.error('usage: node .claude/workflows/test/validate.mjs <workflow script>');
  process.exit(2);
}
const src = readFileSync(path, 'utf8');
let fail = 0;
const ok = (m) => console.log('  PASS  ' + m);
const bad = (m) => { console.log('  FAIL  ' + m); fail++; };

// 1. Syntax. Top-level `return` is legal only because the runtime wraps the body
// in an async function, so reproduce that wrapper before parsing.
const body = src.replace(/^export\s+const\s+meta\s*=/, 'const meta =');
try {
  new Function('args', 'log', 'phase', 'agent', 'parallel', 'pipeline', 'workflow', 'budget',
    '"use strict"; return (async () => {' + body + '})');
  ok('parses as an async workflow body (top-level return accepted)');
} catch (e) {
  bad('syntax error: ' + e.message);
}

// 2. meta must be a pure literal — no interpolation, calls or spreads.
const metaMatch = src.match(/^export const meta = (\{[\s\S]*?\n\});/m);
if (!metaMatch) { bad('could not locate `export const meta = {...};`'); }
else {
  const m = metaMatch[1];
  // Strip string CONTENTS first, so punctuation inside a description is not mistaken
  // for syntax. What remains is the structure, which must be literal all the way down.
  const bare = m.replace(/'[^']*'/g, "''").replace(/"[^"]*"/g, '""');
  const impure = [
    [/\$\{/, 'template interpolation'],
    [/\.\.\./, 'a spread'],
    [/\w+\s*\(/, 'a function call'],
    // `+` between two string literals is a BinaryExpression, which the runtime rejects
    // even though the value is constant. A long description must be ONE literal, however
    // unwieldy the line. This is the exact form that got spec-consolidate.js rejected on
    // its first launch after the validator passed it.
    [/\+/, 'string concatenation (a BinaryExpression — use one long literal instead)'],
    [/`/, 'a template literal (use a plain quoted string)'],
  ].filter(([re]) => re.test(bare));
  if (impure.length) {
    impure.forEach(([, why]) => bad('meta is not a pure literal: contains ' + why));
  } else ok('meta is a pure literal');

  // 3. Phase titles declared vs used.
  const declared = [...m.matchAll(/title:\s*'([^']+)'/g)].map((x) => x[1]);
  const usedGlobal = [...src.matchAll(/\bphase\('([^']+)'\)/g)].map((x) => x[1]);
  const usedOpt = [...src.matchAll(/phase:\s*'([^']+)'/g)].map((x) => x[1]);
  const used = [...new Set([...usedGlobal, ...usedOpt])];
  const missing = used.filter((u) => !declared.includes(u));
  const unused = declared.filter((d) => !used.includes(d));
  console.log('        declared: ' + JSON.stringify(declared));
  console.log('        used:     ' + JSON.stringify(used));
  if (missing.length) bad('phase(s) used but not declared in meta: ' + missing.join(', '));
  else ok('every used phase is declared');
  if (unused.length) bad('phase(s) declared but never used: ' + unused.join(', '));
  else ok('every declared phase is used');
}

// 4. Constructs the workflow runtime forbids.
const banned = [
  [/\bDate\.now\s*\(/, 'Date.now() — unavailable (breaks resume)'],
  [/\bMath\.random\s*\(/, 'Math.random() — unavailable (breaks resume)'],
  [/\bnew Date\s*\(\s*\)/, 'argless new Date() — unavailable (breaks resume)'],
  [/\brequire\s*\(/, 'require() — no Node API access'],
  [/^\s*import\s+/m, 'import — no module access'],
  [/\bprocess\./, 'process.* — no Node API access'],
  [/:\s*(string|number|boolean)\b/, 'TypeScript type annotation'],
];
let bannedHit = 0;
for (const [re, why] of banned) {
  if (re.test(src)) { bad('forbidden: ' + why); bannedHit++; }
}
if (!bannedHit) ok('no forbidden runtime constructs');

// 5. parallel() must receive thunks, not promises.
const parallelArgs = [...src.matchAll(/parallel\(\s*([\s\S]{0,80})/g)].map((x) => x[1]);
const suspicious = parallelArgs.filter((s) => /=>\s*agent\(/.test(s) && !/\(\)\s*=>/.test(s));
if (suspicious.length) bad('parallel() may be receiving promises rather than () => thunks');
else ok('parallel() receives thunks');

console.log('\n' + (fail ? fail + ' PROBLEM(S)' : 'ALL CHECKS PASSED'));
process.exit(fail ? 1 : 0);
