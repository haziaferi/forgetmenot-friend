export const meta = {
  name: 'spec-consolidate',
  description: 'Rebuild a spec from source, adversarially fact-check every claim and citation, and prove no source line was dropped',
  whenToUse: 'Consolidating drifted documentation into one current-state spec, or rebuilding an existing spec after the code has moved. args: {sources[], code[], outDir, specPath, sections?[], preserveNote?}. sources are the documents being retired or refreshed; code is the authority that overrides them. The workflow drafts and verifies; it does not assemble or delete anything, returning the pieces and a coverage report for the caller to assemble.',
  phases: [
    { title: 'Survey', detail: 'compute the section map, file landmarks and preserve-ranges from the sources themselves' },
    { title: 'Draft', detail: 'one writer per section, reading the code rather than the retired documents' },
    { title: 'Verify', detail: 'adversarial fact-check; every file:line citation resolved by reading it' },
    { title: 'Correct', detail: 'apply anchored corrections and re-read to confirm they landed' },
    { title: 'Coverage', detail: 'two lenses accounting for every source line; nothing dropped silently' },
  ],
};

// ---------------------------------------------------------------------------
// Args, defensively. A bare invocation should say what it needs, not crash.
// ---------------------------------------------------------------------------
let a = args;
if (typeof a === 'string') { try { a = JSON.parse(a); } catch { a = null; } }
if (!a || typeof a !== 'object' || !Array.isArray(a.code) || !a.code.length) {
  log('spec-consolidate needs at least {code: [...], outDir, specPath} — nothing to do.');
  return {
    started: false,
    reason: 'missing-args',
    next:
      'Re-invoke with args like {sources: ["AUDIT.md"], code: ["src/**", "build.gradle"], ' +
      'outDir: ".spec-build", specPath: "SPEC.md"}. `code` is required and is the authority; ' +
      '`sources` are the documents being retired and are treated as suspect.',
  };
}

const SOURCES = Array.isArray(a.sources) ? a.sources : [];
const CODE = a.code;
const OUT = a.outDir || '.spec-build';
const SPEC = a.specPath || 'SPEC.md';
const PRESERVE_NOTE =
  a.preserveNote ||
  'Historical records (dated entries, superseded markers, rejected findings) are preserved verbatim ' +
  'rather than rewritten. Their value is what cannot be recovered from the code.';

const list = (xs) => xs.map((x) => '  - ' + x).join('\n');

// Shared framing every agent gets. The authority rule is the whole point: the
// retired documents drifted, which is usually why a consolidation is happening.
const GROUND =
  'AUTHORITY: the code is right and the documents are suspect. Every factual claim must be read out of\n' +
  'the source files listed under CODE. Do not restate a claim from a retired document without confirming\n' +
  'it against the code first — those documents drifted, which is why they are being replaced.\n\n' +
  'CODE (authoritative):\n' + list(CODE) + '\n\n' +
  (SOURCES.length ? 'RETIRED DOCUMENTS (suspect; useful for intent and history, not for facts):\n' + list(SOURCES) + '\n\n' : '') +
  'LINE NUMBERS: never copy a line number out of prose, a prior draft, or these instructions. Open the\n' +
  'file and read the line before citing it. Any number you were handed may already be stale — files grow\n' +
  'while a run is in progress.\n';

// ---------------------------------------------------------------------------
// Schemas
// ---------------------------------------------------------------------------
const SURVEY_SCHEMA = {
  type: 'object',
  required: ['sections', 'landmarks', 'preserveRanges'],
  properties: {
    sections: {
      type: 'array',
      items: {
        type: 'object',
        required: ['n', 'title', 'subject'],
        properties: {
          n: { type: 'integer' },
          title: { type: 'string' },
          subject: { type: 'string', description: 'one line: what this section covers, so others can refer to it without guessing' },
        },
      },
    },
    landmarks: {
      type: 'array',
      items: {
        type: 'object',
        required: ['file', 'lines'],
        properties: {
          file: { type: 'string' },
          lines: { type: 'integer', description: 'total line count as measured during this run' },
          note: { type: 'string' },
        },
      },
    },
    preserveRanges: {
      type: 'array',
      description: 'material to carry over verbatim rather than rewrite, with exact boundaries',
      items: {
        type: 'object',
        required: ['file', 'start', 'end', 'why'],
        properties: {
          file: { type: 'string' },
          start: { type: 'integer' },
          end: { type: 'integer' },
          why: { type: 'string' },
        },
      },
    },
    boundaryRisks: {
      type: 'array',
      description: 'places where a preserve-range boundary could silently drop content, e.g. a list whose later entries are historical',
      items: { type: 'string' },
    },
  },
};

const DRAFT_SCHEMA = {
  type: 'object',
  required: ['path', 'citations', 'crossRefs'],
  properties: {
    path: { type: 'string' },
    citations: { type: 'integer', description: 'number of file:line citations written' },
    crossRefs: { type: 'array', items: { type: 'integer' }, description: 'section numbers referenced, from the supplied map only' },
    uncertain: { type: 'array', items: { type: 'string' }, description: 'claims that could not be confirmed from code' },
  },
};

const VERIFY_SCHEMA = {
  type: 'object',
  required: ['citationsChecked', 'citationsBroken', 'errors'],
  properties: {
    citationsChecked: { type: 'integer' },
    citationsBroken: { type: 'integer' },
    errors: {
      type: 'array',
      items: {
        type: 'object',
        required: ['line', 'currentText', 'replacement', 'why'],
        properties: {
          line: { type: 'integer', description: 'line number in the draft file' },
          currentText: { type: 'string', description: 'the exact text on that line, copied verbatim, not paraphrased' },
          replacement: { type: 'string' },
          why: { type: 'string' },
          severity: { type: 'string', enum: ['wrong', 'imprecise', 'stale-reference'] },
        },
      },
    },
  },
};

const CORRECT_SCHEMA = {
  type: 'object',
  required: ['applied', 'unapplied', 'confirmed'],
  properties: {
    applied: { type: 'integer' },
    unapplied: { type: 'array', items: { type: 'string' } },
    confirmed: { type: 'boolean', description: 'true only if the file was re-read after editing and the changes are present' },
  },
};

const COVERAGE_SCHEMA = {
  type: 'object',
  required: ['unrepresented', 'verdict'],
  properties: {
    verdict: { type: 'string', enum: ['complete', 'gaps-found'] },
    checkedLines: { type: 'integer' },
    unrepresented: {
      type: 'array',
      items: {
        type: 'object',
        required: ['file', 'start', 'end', 'what', 'risk'],
        properties: {
          file: { type: 'string' },
          start: { type: 'integer' },
          end: { type: 'integer' },
          what: { type: 'string' },
          risk: { type: 'string', enum: ['loses-history', 'loses-fact', 'benign'] },
        },
      },
    },
  },
};

// ---------------------------------------------------------------------------
// Phase 1 — Survey. Everything downstream consumes values computed here, so no
// stale hand-typed range can enter the run. This is the fix for the failure
// where drafters were handed line ranges that edits had already invalidated.
// ---------------------------------------------------------------------------
phase('Survey');

const survey = await agent(
  GROUND + '\n' +
  'TASK: survey these files and return the map the rest of the run will be built on. Measure, do not estimate.\n\n' +
  '1. sections — the numbered section list for ' + SPEC + '. ' +
  (Array.isArray(a.sections) && a.sections.length
    ? 'A proposed list is given below; confirm it covers everything in the code and say so in `boundaryRisks` if it does not. Keep the given numbering.\n' +
      JSON.stringify(a.sections, null, 2) + '\n'
    : 'Derive it from what the code actually contains. Number it from 1.\n') +
  '   Each entry needs a one-line `subject` so other writers can refer to the section without guessing.\n\n' +
  '2. landmarks — for every file in CODE and every retired document, its exact current line count\n' +
  '   (`wc -l`). These are measured now because files change during a run.\n\n' +
  '3. preserveRanges — the exact line ranges of material that must be carried over verbatim rather than\n' +
  '   rewritten. ' + PRESERVE_NOTE + '\n' +
  '   Give real boundaries read off the file, not round numbers.\n\n' +
  '4. boundaryRisks — this is the one that matters most. Look specifically for places where a\n' +
  '   preserve-range boundary could silently drop content: a list whose later entries are historical\n' +
  '   rather than current, a section that mixes live and resolved items, a dated block that continues\n' +
  '   past an obvious-looking end. In a previous run a preserve-range stopped short and two resolved\n' +
  '   entries in a "known limitations" list fell out of the document entirely — excluded from the\n' +
  '   current-state sections because they were no longer true, and past the end of the preserved\n' +
  '   history. Name every place that shape could occur here.',
  { label: 'survey', schema: SURVEY_SCHEMA },
);

if (!survey || !survey.sections || !survey.sections.length) {
  log('Survey returned no section map — stopping rather than drafting against a guess.');
  return { started: true, failed: 'survey', next: 'Re-run; if it fails again, pass sections explicitly in args.' };
}

// The authoritative map, rendered once and embedded in every writer's prompt.
// This is the fix for writers guessing each other's section numbers.
const MAP =
  survey.sections.map((s) => '  ' + s.n + '. ' + s.title + ' — ' + s.subject).join('\n');

const LANDMARKS = (survey.landmarks || [])
  .map((l) => '  ' + l.file + ' — ' + l.lines + ' lines' + (l.note ? ' (' + l.note + ')' : ''))
  .join('\n');

const PRESERVE = (survey.preserveRanges || [])
  .map((r) => '  ' + r.file + ':' + r.start + '-' + r.end + ' — ' + r.why)
  .join('\n') || '  (none declared)';

log('Survey: ' + survey.sections.length + ' sections, ' + (survey.preserveRanges || []).length +
    ' preserve-range(s), ' + ((survey.boundaryRisks || []).length) + ' boundary risk(s) flagged.');
if ((survey.boundaryRisks || []).length) {
  survey.boundaryRisks.forEach((r) => log('  boundary risk: ' + r));
}

const SHARED =
  GROUND + '\n' +
  'SECTION MAP (authoritative — this is the only source of section numbers):\n' + MAP + '\n\n' +
  'CROSS-REFERENCES: refer to another section only by a number that appears in the map above. If a\n' +
  'subject is not in the map, name it in words instead. Never write "see section N" from memory or\n' +
  'inference — a previous run produced references to sections that turned out to be numbered\n' +
  'differently, because each writer was guessing at its neighbours.\n\n' +
  'MEASURED FILE LENGTHS (as of this run):\n' + (LANDMARKS || '  (none)') + '\n\n' +
  'PRESERVED VERBATIM (do not restate this material as current fact):\n' + PRESERVE + '\n';

// ---------------------------------------------------------------------------
// Phases 2-4 — pipeline: draft, verify, correct. No barrier: section 3 can be
// in Correct while section 7 is still drafting.
// ---------------------------------------------------------------------------
const results = await pipeline(
  survey.sections,

  // --- Draft -------------------------------------------------------------
  (s) =>
    agent(
      SHARED + '\n' +
      'TASK: write section ' + s.n + ', "' + s.title + '".\n' +
      'Subject: ' + s.subject + '\n\n' +
      'Write it to ' + OUT + '/section-' + s.n + '.md, starting with a `## ' + s.n + '. ' + s.title + '` heading.\n\n' +
      'Rules:\n' +
      '- Describe the system as it is now, in the present tense. No changelog, no "recently changed".\n' +
      '- Every non-obvious claim carries a `file:line` citation. Open the file and read the line first;\n' +
      '  a citation that points at the wrong line is worse than none, because it looks checked.\n' +
      '- Explain why, not just what, wherever the code encodes a decision that would otherwise look\n' +
      '  arbitrary. That reasoning is the part a reader cannot recover alone.\n' +
      '- If you cannot confirm something from the code, leave it out and list it in `uncertain`.\n' +
      '  Do not carry it over from a retired document on faith.',
      { label: 'draft:' + s.n, phase: 'Draft', schema: DRAFT_SCHEMA },
    ),

  // --- Verify ------------------------------------------------------------
  // Note the path is recomputed rather than taken from the draft's own report —
  // a writer that misreports where it wrote should not redirect its checker.
  (draft, s) =>
    !draft
      ? { draftFailed: true }
      : agent(
          GROUND + '\n' +
          'SECTION MAP (authoritative):\n' + MAP + '\n\n' +
          'TASK: adversarially fact-check ' + OUT + '/section-' + s.n + '.md. You did not write it. Assume it is wrong and\n' +
          'try to prove it, claim by claim, against the code.\n\n' +
          'Two things are mandatory:\n' +
          '1. Resolve EVERY `file:line` citation by opening that file and reading that exact line. Report\n' +
          '   how many you checked and how many pointed somewhere else. Stale citations are the most\n' +
          '   common defect here and they are invisible to a reader.\n' +
          '2. Check every cross-reference against the section map above. A reference to a section number\n' +
          '   that does not match the map is an error even if the prose reads fine.\n\n' +
          'Report each error anchored for mechanical application:\n' +
          '- `line`: the line number in the draft.\n' +
          '- `currentText`: that line copied EXACTLY as it appears, byte for byte. Do not paraphrase,\n' +
          '  re-wrap, or trim it. In a previous run several corrections could not be applied\n' +
          '  automatically because the quoted text had been re-wrapped and no longer matched the file.\n' +
          '- `replacement`: the corrected text for that line.\n' +
          '- `why`: what makes the original wrong, with the evidence you read.\n\n' +
          'Do not edit the file. Report only.',
          { label: 'verify:' + s.n, phase: 'Verify', schema: VERIFY_SCHEMA, effort: 'high' },
        ).then((v) => ({
          // Carry the writer's own unconfirmable claims forward. A drafter saying
          // "I could not confirm this from the code" is the signal that stops a
          // retired document's assertion being restated on faith, so it has to
          // survive to the caller rather than dying at this stage.
          verify: v,
          uncertain: (draft && draft.uncertain) || [],
        })),

  // --- Correct -----------------------------------------------------------
  // Always returns an object. A section with nothing to correct is a success,
  // not a missing result — returning null here would score a clean draft as a
  // failed one, and the citation counts from Verify would be lost with it.
  async (prev, s) => {
    const verdict = prev && prev.verify;
    const base = {
      uncertain: (prev && prev.uncertain) || [],
      citationsChecked: verdict ? verdict.citationsChecked || 0 : 0,
      citationsBroken: verdict ? verdict.citationsBroken || 0 : 0,
      errorsFound: verdict && verdict.errors ? verdict.errors.length : 0,
    };
    if (!verdict) {
      const why = prev && prev.draftFailed ? 'draft stage returned nothing' : 'verify stage returned nothing';
      return Object.assign(base, { ok: false, applied: 0, unapplied: [why], confirmed: false });
    }
    if (!base.errorsFound) {
      return Object.assign(base, { ok: true, applied: 0, unapplied: [], confirmed: true });
    }
    const done = await agent(
      'TASK: apply ' + verdict.errors.length + ' verified correction(s) to ' + OUT + '/section-' + s.n + '.md.\n\n' +
      'Corrections (JSON):\n' + JSON.stringify(verdict.errors, null, 2) + '\n\n' +
      'Apply each one. If `currentText` does not match the file exactly — usually line wrapping — locate\n' +
      'the line by number and by meaning, then apply the change there rather than skipping it.\n\n' +
      'After editing, re-read the file and confirm each change is present. Set `confirmed` true only if\n' +
      'you actually re-read it. List anything you could not apply, and why, in `unapplied` — do not\n' +
      'report a correction as applied because it looked applicable.',
      { label: 'correct:' + s.n, phase: 'Correct', schema: CORRECT_SCHEMA, effort: 'low' },
    );
    // A section is only ok once every correction is in and the agent re-read the file to
    // confirm it; "the stage returned" is not the same claim.
    const result = done || { applied: 0, unapplied: ['correct stage returned nothing'], confirmed: false };
    return Object.assign(base, result, {
      ok: !!done && !!result.confirmed && !(result.unapplied || []).length,
    });
  },
);

// ---------------------------------------------------------------------------
// Phase 5 — Coverage. A genuine barrier: each lens needs every section at once
// to decide whether a given source line is represented anywhere.
// ---------------------------------------------------------------------------
const drafted = survey.sections.map((s) => OUT + '/section-' + s.n + '.md');

const COVERAGE_GROUND =
  GROUND + '\n' +
  'DRAFTED SECTIONS:\n' + list(drafted) + '\n\n' +
  'PRESERVED VERBATIM:\n' + PRESERVE + '\n\n' +
  'THE INVARIANT: every line of every retired document must end up in exactly one of two places —\n' +
  'restated as current fact in a drafted section, or preserved verbatim in a preserve-range. A line in\n' +
  'NEITHER has been silently dropped, and that is what you are looking for.\n\n' +
  'The subtle case, which has actually happened: an entry marked resolved or fixed in a list of known\n' +
  'limitations is correctly ABSENT from the current-state sections, because it is no longer a\n' +
  'limitation. It therefore has to be inside the preserved history. If the preserve-range boundary\n' +
  'stops short of it, the entry exists nowhere and no single reviewer notices, because each half looks\n' +
  'correct on its own.\n';

const lenses = SOURCES.length
  ? [
      {
        key: 'lines',
        prompt:
          'LENS: line accounting, mechanically. Work through each retired document from line 1 to its\n' +
          'last line. For each block, decide which drafted section restates it or which preserve-range\n' +
          'contains it. Use the shell — line counts, ranges, diffing normalised text — rather than\n' +
          'reading impressionistically. Report every range you cannot place, with its line numbers.\n' +
          'Report the total number of source lines you accounted for in `checkedLines`.',
      },
      {
        key: 'claims',
        prompt:
          'LENS: assertions. Ignore line numbers. Extract the substantive assertions the retired\n' +
          'documents make — decisions taken, options rejected, constraints, warnings, reasoning — and\n' +
          'check whether each one survives somewhere in the drafted sections or the preserved history.\n' +
          'You are looking for meaning that was lost while the words were being rewritten, which line\n' +
          'accounting cannot see. Report each lost assertion with the lines it came from.',
      },
    ]
  : [
      {
        key: 'claims',
        prompt:
          'LENS: assertions. No retired documents were supplied, so check the drafted sections against\n' +
          'the code instead: find behaviour, constraints and decisions present in the code that no\n' +
          'section describes. Report each as an unrepresented range in the code file.',
      },
    ];

const coverage = (
  await parallel(
    lenses.map((l) => () =>
      agent(COVERAGE_GROUND + '\n' + l.prompt, {
        label: 'coverage:' + l.key,
        phase: 'Coverage',
        schema: COVERAGE_SCHEMA,
        effort: 'high',
      }),
    ),
  )
).filter(Boolean);

// ---------------------------------------------------------------------------
// Report. Plain code, no agent — counting is not a judgement call.
// ---------------------------------------------------------------------------
const perSection = survey.sections.map((s, i) => {
  const r = results[i];
  if (!r) {
    // The whole chain dropped for this section — a stage threw.
    return {
      n: s.n, title: s.title, path: OUT + '/section-' + s.n + '.md',
      ok: false, errorsFound: 0, corrections: 0, citationsChecked: 0, citationsBroken: 0,
      unapplied: ['section produced no result — draft, verify or correct threw'],
      uncertain: [], confirmed: false,
    };
  }
  return {
    n: s.n,
    title: s.title,
    path: OUT + '/section-' + s.n + '.md',
    ok: !!r.ok,
    errorsFound: r.errorsFound || 0,
    corrections: r.applied || 0,
    citationsChecked: r.citationsChecked || 0,
    citationsBroken: r.citationsBroken || 0,
    unapplied: r.unapplied || [],
    uncertain: r.uncertain || [],
    confirmed: !!r.confirmed,
  };
});

const sum = (k) => perSection.reduce((n, s) => n + s[k], 0);
const gaps = coverage.flatMap((c) => (c.unrepresented || []).filter((u) => u.risk !== 'benign'));
const unapplied = perSection.flatMap((s) => s.unapplied);
const broken = perSection.filter((s) => !s.ok);

log('Drafted ' + survey.sections.length + ' section(s); ' +
    sum('errorsFound') + ' error(s) found, ' + sum('corrections') + ' applied; ' +
    sum('citationsChecked') + ' citation(s) resolved, ' + sum('citationsBroken') + ' stale; ' +
    gaps.length + ' coverage gap(s).');
if (broken.length) log('WARNING: ' + broken.length + ' section(s) did not complete cleanly.');
const unconfirmed = perSection.flatMap((s) => s.uncertain.map((u) => ({ section: s.n, claim: u })));
if (unconfirmed.length) log('NOTE: ' + unconfirmed.length + ' claim(s) could not be confirmed from code and were left out.');
if (unapplied.length) log('WARNING: ' + unapplied.length + ' correction(s) could not be applied — listed in the result.');
if (gaps.length) log('WARNING: ' + gaps.length + ' source range(s) are represented nowhere — listed in the result.');

return {
  started: true,
  spec: SPEC,
  outDir: OUT,
  sections: perSection,
  totals: {
    errorsFound: sum('errorsFound'),
    correctionsApplied: sum('corrections'),
    citationsChecked: sum('citationsChecked'),
    citationsBroken: sum('citationsBroken'),
    sectionsIncomplete: broken.length,
  },
  sectionMap: survey.sections,
  preserveRanges: survey.preserveRanges || [],
  boundaryRisks: survey.boundaryRisks || [],
  coverage: {
    // A lens that failed checked nothing, so "no gaps" from the rest is not "complete".
    verdict: gaps.length ? 'gaps-found' : coverage.length < lenses.length ? 'incomplete' : 'complete',
    lenses: coverage.map((c) => ({ verdict: c.verdict, checkedLines: c.checkedLines || null })),
    gaps: gaps,
  },
  unappliedCorrections: unapplied,
  unconfirmedClaims: unconfirmed,
  next:
    'Sections are on disk in ' + OUT + ' and have NOT been assembled — assembly, deletion of the retired ' +
    'documents, and any commit are deliberately left to the caller. Before assembling: resolve every entry ' +
    'in `coverage.gaps` (each is source material currently represented nowhere) and every entry in ' +
    '`unappliedCorrections`. Preserve the ranges in `preserveRanges` verbatim, and verify after assembly ' +
    'that those bytes are unchanged.',
};
