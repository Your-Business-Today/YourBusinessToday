# Refactor audit — baseline after round 20

Generated 2026-12-03 from refactor/round-20, replacing the baseline of 2026-12-02 (1181835e).

## Headline

**Code quality score 99.8% → 99.9%.** Duplication 0.41% → 0.14% (111 clones → 42). **0 of 6,493 source files are over the 100-line limit (0.0%)**; the worst file is 0 lines.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **99.9%** | **60** | |
| Files over the line limit | 0 in 6493 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 10070 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 9414 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0.14 | 99.3% | 8 | 20 |
| Explanatory comment lines | 0 in 247.85 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 2 in 247.85 thousand lines | 100.0% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 10968 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 247.85 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 247.85 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 10070 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 325 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **99.9%** | **20** | |
| Conditions with calls tangled inside calls | 0 in 9414 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 9414 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 2 in 10070 functions | 99.8% | 6 | 10% of functions |
| **Widget adoption** | | **100.0%** | **8** | |
| Markup written by hand where a widget should be | 0 in 658 widget slots | 100.0% | 8 | 50% of widget slots |
| **Input validation** | | **100.0%** | **8** | |
| Doors that write without checking their input against the columns | 0 in 509 write doors | 100.0% | 8 | 50% of write doors |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 6493, totalLines: 247850, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 10070, elseBlocks: 0, ifBlocks: 9414, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 2, measurementIsHeuristic: True |
| duplication | clones: 42, duplicatedLines: 346, totalLines: 251280, duplicatedPercentage: 0.14 |
| naming | bannedAbbreviationHits: 205, unprefixedBooleans: 12 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 2 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 1084, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 10070 |
| designPatterns | roleFamilies: 302, predictedFiles: 325, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 111, components: 898, orphanComponents: 0, averagePageLines: 40 |
| siteDefinition | routes: 110, views: 1012, siteComponents: 886, catalogue: 14, widgetUsages: 658, handRolledElements: 0, widgetSlots: 658, viewsWithHandRolled: 0, boxedContentWidgets: 0, designSheets: 8, designsLastChecked: 2026-11-13, brandCheckedAt: never |
| inputValidation | schemaTables: 283, limitedColumns: 0, writeDoors: 509, unvalidatedDoors: 0, looserLimits: 0 |
| fileAreas | totalFiles: 7245, backend: 1942, frontend: 1420, tests: 1227, shared: 1220, api: 851, database: 310, tooling: 165, docs: 91, infrastructure: 19 |

## Round 20 — the tests share their stand-ins

The plan held one step, Pass 5's duplication sweep, and almost all of what jscpd found was the same mock set-up written into many connector tests. Each step moved that set-up verbatim into one shared mocks module or fixture, in the shape the repository already uses (`booksYourBusinessTodayMocks.ts`, `brandJewelMocks.ts`: a side-effect module of `vi.mock` calls, reading a small world fixture through `await import`). No production code changed, and every test passes as before.

- **Lead-from-email tests**: the ten-function register and its nine mocks move to `leadRegister.fixture.ts` and `leadFromEmailMocks.ts`; `addLead` and `expectNothingWritten` to `leadFromEmailSteps.fixture.ts`. 38-line clone gone.
- **Supabase environment**: 24 tests stood in for `$env/static/public`, `$env/dynamic/private` and `$env/dynamic/public` in the same three mocks; they now import `$lib/server/testing/supabaseEnvironmentMocks`.
- **Chat writing tests**: the organisation, switched-on modules and rooms move to `chatConnectorMocks.ts` (modules in `chatModules` on the chat world); running an action is `runChatWriting` in `runChatWriting.fixture.ts`.
- **Task deletion and loan tests**: the four task deletion mocks move to `taskDeletionMocks.ts`; the start-up loan and laptops budget move into `booksLoanWorld.fixture.ts`.
- **Chatbot gate and coverage**: the chatbot's question and reading trail moves to `chatbotTrailMocks.ts` and `chatbotTrail` in `businessBrainChatbotTrailFixtures.ts`.
- **Books tests**: thirty tests wrote one of three organisation-and-modules headers; they now import `booksYourBusinessTodayStandingMocks`, `booksJewelStandingMocks` or `booksJewelMocks`, the modules kept in `booksStanding.fixture.ts`.
- **Migration tests**: ten tests' "only adds" and "server's alone, exported" checks become `expectOnlyAdditions` and `expectServerOnlyAndExported` in `$lib/server/testing/migrationExpectations.ts`.
- **Chat room tests**: four files' `room` factory becomes `chatRoom.fixture.ts`.
- **Jewel tests**: ten brand and business brain tests take Jewel Enterprises and its modules from `jewelOrganisationMocks.ts` and `jewelStanding.fixture.ts`; `brandKitReadMocks.ts` builds on it.
- **Held**: every ratcheted figure held or improved; the gate passed after every step.
- **Division signature**: about twenty small test-support files were added (mocks and fixtures), the expected cost of giving shared set-up one home. The Stripe receiving tests were left: they reassign a shared `let` in each test, so sharing them would mean rewriting, not moving.

## The journey so far

| Figure | 2 Dec 2026 | After round 20 |
| --- | --- | --- |
| Code quality score | 99.8% | **99.9%** |
| Worst file | 0 | **0** |
| Duplication % | 0.42 | **0.14** |
| Else blocks | 0 | **0** |
| Functions over the limit | 0 | **0** |
| Files over the limit | 0 | **0** |

## Worst files by length

All files are within the limit.

Full detail, including every offender list, is in `audit.json`.

## Next round, named

1. Give `parseDocumentUpload / parseVersionUpload` one home. The same function, word for word: 8 lines, identical in 2 files: src/lib/server/projectDocuments/documentVersionRecord.ts, src/lib/server/projectDocuments/projectDocumentRecord.ts. Evidence: 0/2 bound from their own markup, 0/2 framework-invoked, 2/2 imported elsewhere.
2. Give `kindsListedIn` one home. The same function, word for word: 5 lines, identical in 3 files: src/lib/server/clients/clientRenamedMigration.test.ts, src/lib/server/clients/websitePitchEventsMigration.test.ts, src/lib/server/workflowMap/mapConfirmationMigration.test.ts. Evidence: 0/3 bound from their own markup, 0/3 framework-invoked, 0/3 imported elsewhere.
3. Give `raisingRefusal / whiteboardRoomRefusal` one home. The same function, word for word: 5 lines, identical in 2 files: src/lib/data/chat/validateChatDecision.ts, src/lib/data/chat/validateChatWhiteboard.ts. Evidence: 0/2 bound from their own markup, 0/2 framework-invoked, 2/2 imported elsewhere.
4. Give `textLeftOutAsBlank / wordsOf` one home. The same function, word for word: 5 lines, identical in 2 files: src/lib/data/chat/validateChatMessage.ts, src/lib/data/fieldChecks.ts. Evidence: 0/2 bound from their own markup, 0/2 framework-invoked, 1/2 imported elsewhere.
5. Give `acceptanceForm / formWith` one home. The same function, word for word: 5 lines, identical in 2 files: src/lib/server/projects/readTaskDeletionRequest.test.ts, src/lib/server/termsAcceptance/readAcceptanceForm.test.ts. Evidence: 0/2 bound from their own markup, 0/2 framework-invoked, 0/2 imported elsewhere.

No file is over the limit; what is left is five small functions written word for word in two or three files, the last 0.14% of duplication, two accessor names and two magic values.
