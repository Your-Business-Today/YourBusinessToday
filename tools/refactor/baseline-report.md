# Refactor audit — baseline after round 22

Generated 2026-12-07 from refactor/round-22 with staging at 1781ba7e merged in, replacing the baseline after round 21 (a0e935aa).

## Headline

**Code quality score 99.9% → 99.9%.** Duplication is 0.18% → 0.03%: 54 clone pairs became 11, and 503 repeated lines became 76. Every other figure held at zero. **0 of 7,115 source files are over the 100-line limit (0.0%)**; the worst file is 0 lines.

The widgets' designs: there is a design index. The brand sheet is `docs/design/brand.md`, and the site has never been checked against it. 9 of the 14 catalogue widgets have a design sheet, and the widgets were last checked against those sheets on 2026-12-06. A round reports these and does not run them. To run them, say *"Check the site against the brand"* or *"Check the widgets against their designs"* (widget-design).

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **99.9%** | **60** | |
| Files over the line limit | 0 in 7115 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 11113 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 10420 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0.03 | 99.9% | 8 | 20 |
| Explanatory comment lines | 0 in 269.15 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 0 in 269.15 thousand lines | 100.0% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 12070 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 269.15 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 269.15 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 11113 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 341 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **100.0%** | **20** | |
| Conditions with calls tangled inside calls | 0 in 10420 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 10420 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 11113 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **100.0%** | **8** | |
| Markup written by hand where a widget should be | 0 in 722 widget slots | 100.0% | 8 | 50% of widget slots |
| **Input validation** | | **100.0%** | **8** | |
| Doors that write without checking their input against the columns | 0 in 565 write doors | 100.0% | 8 | 50% of write doors |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 7115, totalLines: 269146, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 11113, elseBlocks: 0, ifBlocks: 10420, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 11, duplicatedLines: 76, totalLines: 272451, duplicatedPercentage: 0.03 |
| naming | bannedAbbreviationHits: 208, unprefixedBooleans: 15 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 1349, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 11113 |
| designPatterns | roleFamilies: 332, predictedFiles: 341, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 107, components: 957, orphanComponents: 0, averagePageLines: 41 |
| siteDefinition | routes: 106, views: 1067, siteComponents: 945, catalogue: 14, widgetUsages: 722, handRolledElements: 0, widgetSlots: 722, viewsWithHandRolled: 0, boxedContentWidgets: 0, designSheets: 9, designsLastChecked: 2026-12-06, brandCheckedAt: never |
| inputValidation | schemaTables: 308, limitedColumns: 0, writeDoors: 565, unvalidatedDoors: 0, looserLimits: 0 |
| fileAreas | totalFiles: 7907, backend: 2146, frontend: 1473, shared: 1366, tests: 1347, api: 950, database: 340, tooling: 170, docs: 96, infrastructure: 19 |

## Round 22 — the repeated test setup and six repeated lookups get one home each

The plan had one step, the Pass 5 sweep of duplication to zero. The gate was green on `staging` before the first change. Most of the 54 clone pairs were test setup written out again in each test file, and seven were production code. This round took 43 of them. Nothing changed behaviour, and the schema is untouched.

- **Duplication %: 0.18 → 0.03, in production code:**
  - **The client, the person and the kept video a connector action names:** `clientOnRegister`, `personOnRegister` and `keptProjectVideo` each check the id and find the record once. `delete_client` and the brought-in-by action, `delete_person` and `read_person`, and the three video actions call them. Every refusal reads as it did.
  - **The inline upload:** `readInlineUpload` in `uploadBoxFileSteps.ts` reads, names and checks a small file sent as base64. The task box and the chat box both call it.
  - **The signer of a contract pack:** `readSignerGiven` and `signerRefusals` in `signatureFieldRefusals.ts` serve the signature and the countersignature, and `PackSignerFields.svelte` draws the three inputs for both forms with the same limits.
  - **The staff check on design requests:** `staffAnsweringRequests` serves the answer and the goal approval.
  - **The document a page's form gives:** `documentGivenOnPage` reads and checks it for the written and the uploaded document.
  - **What a director says:** `parseWhatIsSaid` reads the six shared columns for a contribution made and for one held unsaid.
  - **Smaller ones:** `numberedQuestionLines` for the domain and the map questions, `describedAs` for the two upload forms, and `QuietActionButton.svelte` behind the first terms link button and the open organisation button.
- **Duplication %, in tests:** the mocks a group of tests shares now live in one module the tests import first, as `businessBrainBatchMocks` already did.
  - **Company scope:** `companyScopeMocks`, `companyScopeTodosMock` and `companyScopeAgendaMocks` replace six copies of up to twenty mocks.
  - **Stripe:** `stripeBooksWorld.fixture` holds the invoice, the poster and the kept events for the three Stripe tests.
  - **Books:** `booksSettingsDatabase.fixture`, `booksSwitchedOnModules.fixture` with `booksJewelSwitchableMocks`, and `booksOutbox.fixture` with `booksOutboxMocks`. `booksYourBusinessTodayMocks` and `booksJewelMocks` now carry the blank organisation details, so ten more tests use them.
  - **Migrations:** `tablesCreatedIn` and `policiesIn` in `testing/migrationStatements.ts`, and `expectReadOnlyUnder` beside the other migration expectations, serve seven migration tests.
  - **Lead organisations, chat, brand and the business brain:** `leadOrganisationMocks`, `financeAndOldRoomMocks`, `chatSummaryDatabase.fixture`, `brandBuiltInKitMocks`, `brandDraftingMocks`, `businessBrainJewelMocks`, `domainPage.fixture`, `domainFiling.fixture` and `runLibraryAction.fixture`.
- **Put back:** none.
- **Held:** every ratcheted figure, with the gate green after each pass: files and functions over the limit, else blocks, comments, magic values, member chains, deep indentation, overlong names, orphans, the predicted files, widget adoption and input validation. All 565 write doors still check their input. The doors that now call a shared lookup refuse exactly what they refused before.
- **Division signature:** 32 files were added, each a fixture, a mocks module or a small named module, and none is over the limit. Source files went from 7,072 at the last baseline to 7,115; the other eleven came from features merged since.
- **Left for the next round:** 11 clone pairs of six to eight lines, all in tests and their fixtures. Each is a run of mocks that reads the test's own world (the boardroom, brand content and business brain page tests), or a block of imports two tests happen to share.

## The journey so far

| Figure | 2 Dec 2026 | After round 20 | After round 21 | After round 22 |
| --- | --- | --- | --- | --- |
| Code quality score | 99.8% | **99.9%** | **99.9%** | **99.9%** |
| Prose | — | 99.8% | **100.0%** | **100.0%** |
| Worst file | 0 | **0** | **0** | **0** |
| Duplication % | 0.42 | **0.14** | 0.18 (0.19 at the start of the round) | **0.03** (0.18 at the start of the round) |
| Else blocks | 0 | **0** | **0** | **0** |
| Functions over the limit | 0 | **0** | **0** | **0** |
| Files over the limit | 0 | **0** | **0** | **0** |

Duplication rose from 0.14% to 0.19% between rounds 20 and 21 as features merged. Round 21 brought it to 0.18% and round 22 to 0.03%.

## Worst files by length

All files are within the limit.

## Next round, named

1. Duplication %: 0.03 to zero. The clone pairs are in audit.json under details.duplication.

The plan has no other step. Every file is within the limit, so the worst file is 0 lines over.
