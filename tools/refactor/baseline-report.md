# Refactor audit

Generated 2026-12-06 02:17 UTC.

## Headline

**Code quality score 99.9%.** **0 of 7,059 source files are over the 100-line limit (0.0%)**; the worst file is 0 lines.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **99.9%** | **60** | |
| Files over the line limit | 0 in 7059 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 11082 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 10416 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0.19 | 99.1% | 8 | 20 |
| Explanatory comment lines | 0 in 268.67 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 2 in 268.67 thousand lines | 100.0% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 12035 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 268.67 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 268.67 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 11082 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 341 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **99.8%** | **20** | |
| Conditions with calls tangled inside calls | 1 in 10416 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 10416 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 8 in 11082 functions | 99.3% | 6 | 10% of functions |
| **Widget adoption** | | **100.0%** | **8** | |
| Markup written by hand where a widget should be | 0 in 723 widget slots | 100.0% | 8 | 50% of widget slots |
| **Input validation** | | **100.0%** | **8** | |
| Doors that write without checking their input against the columns | 0 in 561 write doors | 100.0% | 8 | 50% of write doors |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## The repository by area

| Area | Files | Of which audited source | Source lines |
| --- | --- | --- | --- |
| backend | 2,128 | 2,115 | 72,276 |
| frontend | 1,468 | 1,338 | 44,542 |
| shared | 1,362 | 1,343 | 47,704 |
| tests | 1,336 | 1,315 | 61,675 |
| api | 932 | 931 | 41,844 |
| database | 340 | 8 | 254 |
| tooling | 170 | 9 | 370 |
| docs | 96 | 0 | 0 |
| infrastructure | 19 | 0 | 0 |
| **whole repository** | **7,851** | **7,059** | **268,665** |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 7059, totalLines: 268665, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 11082, elseBlocks: 0, ifBlocks: 10416, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 8, measurementIsHeuristic: True |
| duplication | clones: 56, duplicatedLines: 521, totalLines: 272051, duplicatedPercentage: 0.19 |
| naming | bannedAbbreviationHits: 215, unprefixedBooleans: 13 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 2 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 1350, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 1, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 11082 |
| designPatterns | roleFamilies: 329, predictedFiles: 341, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 107, components: 953, orphanComponents: 0, averagePageLines: 41 |
| siteDefinition | routes: 106, views: 1063, siteComponents: 941, catalogue: 14, widgetUsages: 723, handRolledElements: 0, widgetSlots: 723, viewsWithHandRolled: 0, boxedContentWidgets: 0, designSheets: 9, designsLastChecked: 2026-12-06, brandCheckedAt: never |
| inputValidation | schemaTables: 308, limitedColumns: 0, writeDoors: 561, unvalidatedDoors: 0, looserLimits: 0 |
| fileAreas | totalFiles: 7851, backend: 2128, frontend: 1468, shared: 1362, tests: 1336, api: 932, database: 340, tooling: 170, docs: 96, infrastructure: 19 |

## Against the baseline

| Ratcheted figure | Baseline | Now | Verdict |
| --- | --- | --- | --- |
| code quality score | 99.9% | 99.9% | — |
| fileLength.filesOverLimit | 0 | 0 | held |
| fileLength.worstFileLines | 0 | 0 | held |
| functionShape.functionsOverLimit | 0 | 0 | held |
| functionShape.elseBlocks | 0 | 0 | held |
| duplication.duplicatedPercentage | 0.14 | 0.19 | worse |
| comments.explanatoryCommentLines | 0 | 0 | held |
| magicValues.inlineHexColours | 0 | 0 | held |
| inventory.orphanComponents | 0 | 0 | held |
| orphans.orphanFunctions | 0 | 0 | held |
| prose.longMemberChainLines | 0 | 0 | held |
| prose.deeplyIndentedLines | 0 | 0 | held |
| functionNames.overlongFunctionNames | 0 | 0 | held |
| accessorNames.gluedAccessorNames | 2 | 8 | worse |
| conditions.tangledConditionLines | 0 | 1 | worse |
| conditions.literalComparisonLines | 0 | 0 | held |
| designPatterns.predictedFilesMissing | 0 | 0 | held |
| siteDefinition.handRolledElements | 0 | 0 | held |
| siteDefinition.boxedContentWidgets | 0 | 0 | held |
| inputValidation.unvalidatedDoors | 0 | 0 | held |
| inputValidation.looserLimits | 0 | 0 | held |

## Worst files by length

All files are within the limit.

Full detail, including every offender list, is in `audit.json`.
