# Refactor audit — baseline after round 21

Generated 2026-12-06 from refactor/round-21, replacing the baseline after round 20 (6643f7ca).

## Headline

**Code quality score 99.9% → 99.9%.** Prose 99.8% → 100%: accessor names 8 → 0, tangled conditions 1 → 0, and repeated literals 2 → 0. Duplication is 0.19% → 0.18%, with 56 clones before. Every utility step in the plan is done. **0 of 7,072 source files are over the 100-line limit (0.0%)**; the worst file is 0 lines.

The widgets' designs: there is a design index. The brand sheet is \`docs/design/brand.md\`, and the site has never been checked against it. 9 of the 14 catalogue widgets have a design sheet, and the widgets were last checked against those sheets on 2026-12-06. A round reports these and does not run them. To run them, say *"Check the site against the brand"* or *"Check the widgets against their designs"* (widget-design).

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **99.9%** | **60** | |
| Files over the line limit | 0 in 7072 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 11083 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 10410 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0.18 | 99.1% | 8 | 20 |
| Explanatory comment lines | 0 in 268.84 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 0 in 268.84 thousand lines | 100.0% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 12037 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 268.84 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 268.84 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 11083 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 341 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **100.0%** | **20** | |
| Conditions with calls tangled inside calls | 0 in 10410 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 10410 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 11083 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **100.0%** | **8** | |
| Markup written by hand where a widget should be | 0 in 723 widget slots | 100.0% | 8 | 50% of widget slots |
| **Input validation** | | **100.0%** | **8** | |
| Doors that write without checking their input against the columns | 0 in 561 write doors | 100.0% | 8 | 50% of write doors |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 7072, totalLines: 268840, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 11083, elseBlocks: 0, ifBlocks: 10410, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 54, duplicatedLines: 503, totalLines: 272197, duplicatedPercentage: 0.18 |
| naming | bannedAbbreviationHits: 215, unprefixedBooleans: 15 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 1350, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 11083 |
| designPatterns | roleFamilies: 329, predictedFiles: 341, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 107, components: 954, orphanComponents: 0, averagePageLines: 41 |
| siteDefinition | routes: 106, views: 1064, siteComponents: 942, catalogue: 14, widgetUsages: 723, handRolledElements: 0, widgetSlots: 723, viewsWithHandRolled: 0, boxedContentWidgets: 0, designSheets: 9, designsLastChecked: 2026-12-06, brandCheckedAt: never |
| inputValidation | schemaTables: 308, limitedColumns: 0, writeDoors: 561, unvalidatedDoors: 0, looserLimits: 0 |
| fileAreas | totalFiles: 7864, backend: 2131, frontend: 1469, shared: 1364, tests: 1343, api: 932, database: 340, tooling: 170, docs: 96, infrastructure: 19 |

## Round 21 — the utility functions get one home each, and the prose sweep reaches zero

The plan opened with six Pass 3 steps, each a function repeated word for word in more than one file, and four Pass 5 sweeps. Every Pass 3 step is done. Three of the sweeps are now at zero: accessor names, magic values and tangled conditions. Duplication is the one step left, and it opens the next round. Nothing changed behaviour, and the schema is untouched.

- **Give `parseDocumentUpload / parseVersionUpload` one home:** `src/lib/server/storage/grantedUploadRecord.ts` now holds `grantedUploadColumns` and `parseGrantedUpload`. Both document readers use it, and the two copies and their two column strings are deleted. Only `findProjectDocuments` and `findDocumentVersions` imported them.
- **Give `kindsListedIn` one home:** the three migration tests now import it from `src/lib/server/clients/clientEventKinds.fixture.ts`.
- **Give `parsedJsonOrNull / parsedOrNull` one home:** the archive manifest reader uses `/data/jsonText`'s `parsedJsonOrNull`, and its private copy is deleted.
- **Give `raisingRefusal / whiteboardRoomRefusal` one home:** `closedRoomRefusal(room, archivedRefusal)` in `chatRoomPosting.ts` covers the missing room and the archived room. `postingRefusal`, `raisingRefusal` and `whiteboardRoomRefusal` call it, and each keeps its own sentence for an archived room. The tests that hold every sentence pass unchanged.
- **Give `textLeftOutAsBlank / wordsOf` one home:** the chat message door uses `fieldChecks`' `textLeftOutAsBlank`, and its private `wordsOf` is deleted.
- **Give `acceptanceForm / formWith` one home:** a new `src/lib/tests/formDataOf.ts` builds the submitted form. The two copies are gone, and so is a third copy inside `validatePortalRequest.test.ts` that the plan had not listed.
- **Conditions with calls tangled inside calls, 1 → 0:** in `checkCompanyOnOpening`, `isDue` is now named before the condition.
- **Inline magic values, 2 → 0:** in the connector's guidance, `"nobody"` now comes from `nobodyAssigned` and `nobodyWaiting`. Three tests that imported `"vitest"` in double quotes now use the single quotes every other file uses.
- **Accessor names that want to be a property, 8 → 0:** these eight are lookups, so each is renamed for what it finds: `readCompanyNumberOfNotice`, `getProjectIdsOwnedBy`, `getTalliesOfOwnedProjects`, `readDocumentsKeptFor`, `readVideosKeptOnProject`, `readAdvertsKeptForClient`, `readUserOfDatabase` and `readDatabaseFromForm`. Two files are renamed with their functions, and every caller and mock path was updated (4,615 server tests pass).
- **Put back:** none.
- **Held:** every ratcheted figure, with the gate green after every step: files and functions over the limit, else blocks, comments, member chains, deep indentation, overlong names, the predicted files, widget adoption and input validation.
- **Division signature:** none. Two small modules and one test fixture were added, and five copies were deleted.

## The journey so far

| Figure | 2 Dec 2026 | After round 20 | After round 21 |
| --- | --- | --- | --- |
| Code quality score | 99.8% | **99.9%** | **99.9%** |
| Prose | — | 99.8% | **100.0%** |
| Worst file | 0 | **0** | **0** |
| Duplication % | 0.42 | **0.14** | 0.18 (0.19 at the start of the round) |
| Else blocks | 0 | **0** | **0** |
| Functions over the limit | 0 | **0** | **0** |
| Files over the limit | 0 | **0** | **0** |

The rise in duplication from 0.14% to 0.19% happened between the two rounds, as features merged. This round's steps brought it down to 0.18%.

## Worst files by length

All files are within the limit.

## Next round, named

1. Duplication %: 0.18 to zero. The clone pairs are in audit.json under details.duplication.

The plan has no other step. Every file is within the limit, so the worst file is 0 lines over.
