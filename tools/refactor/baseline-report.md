# Refactor audit

Generated 2026-12-21 01:43 UTC.

## Headline

**Code quality score 94.2%.** **0 of 10,841 source files are over the 100-line limit (0.0%)**; the worst file is 0 lines.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **99.9%** | **60** | |
| Files over the line limit | 0 in 10841 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 15986 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 14470 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0.06 | 99.7% | 8 | 20 |
| Explanatory comment lines | 0 in 399.75 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 13 in 399.75 thousand lines | 99.8% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 17604 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 399.75 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 399.75 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 15986 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 755 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **100.0%** | **20** | |
| Conditions with calls tangled inside calls | 0 in 14470 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 14470 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 15986 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **100.0%** | **8** | |
| Markup written by hand where a widget should be | 0 in 1959 widget slots | 100.0% | 8 | 50% of widget slots |
| **Input validation** | | **77.8%** | **8** | |
| Doors that write without checking their input against the columns | 84 in 758 write doors | 77.8% | 8 | 50% of write doors |
| **Connector coverage** | | **67.0%** | **16** | |
| Commands the site offers that the connector does not | 35 in 401 site commands | 82.5% | 8 | 50% of site commands |
| Commands the connector offers that the site does not | 131 in 539 connector commands | 51.4% | 8 | 50% of connector commands |
| **Story** | | **not measured** | **0** | |
| Places the code does not read as its story | not measured | not measured | — | 5 per thousand lines read |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## The repository by area

| Area | Files | Of which audited source | Source lines |
| --- | --- | --- | --- |
| backend | 3,124 | 3,111 | 101,008 |
| frontend | 2,317 | 2,187 | 67,703 |
| shared | 2,314 | 2,292 | 84,048 |
| tests | 2,066 | 2,041 | 93,697 |
| api | 1,186 | 1,185 | 52,364 |
| database | 439 | 8 | 254 |
| tooling | 203 | 17 | 677 |
| docs | 166 | 0 | 0 |
| infrastructure | 20 | 0 | 0 |
| **whole repository** | **11,835** | **10,841** | **399,751** |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 10841, totalLines: 399751, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 15986, elseBlocks: 0, ifBlocks: 14470, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 29, duplicatedLines: 247, totalLines: 407163, duplicatedPercentage: 0.06 |
| naming | bannedAbbreviationHits: 309, unprefixedBooleans: 42 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 13 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 2718, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 15986 |
| designPatterns | roleFamilies: 452, predictedFiles: 755, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 294, components: 1618, orphanComponents: 0, averagePageLines: 35 |
| siteDefinition | routes: 293, views: 1917, siteComponents: 1605, catalogue: 14, widgetUsages: 1959, handRolledElements: 0, widgetSlots: 1959, viewsWithHandRolled: 0, boxedContentWidgets: 0, designSheets: 9, designsLastChecked: 2026-12-06, brandCheckedAt: never |
| inputValidation | schemaTables: 422, limitedColumns: 505, writeDoors: 758, unvalidatedDoors: 84, looserLimits: 0 |
| connectorCoverage | connectorFiles: 1129, siteCommands: 401, commandsWithoutConnector: 35 |
| siteCoverage | connectorCommands: 539, commandsWithoutSite: 131 |
| story | skipped: no readability reading yet: say "Run the readability test" to take one |
| fileAreas | totalFiles: 11835, backend: 3124, frontend: 2317, shared: 2314, tests: 2066, api: 1186, database: 439, tooling: 203, docs: 166, infrastructure: 20 |

## Against the baseline

| Ratcheted figure | Baseline | Now | Verdict |
| --- | --- | --- | --- |
| code quality score | 95.5% | 94.2% | — |
| fileLength.filesOverLimit | 0 | 0 | held |
| fileLength.worstFileLines | 0 | 0 | held |
| functionShape.functionsOverLimit | 0 | 0 | held |
| functionShape.elseBlocks | 0 | 0 | held |
| duplication.duplicatedPercentage | 0.06 | 0.06 | held |
| comments.explanatoryCommentLines | 0 | 0 | held |
| magicValues.inlineHexColours | 0 | 0 | held |
| inventory.orphanComponents | 0 | 0 | held |
| orphans.orphanFunctions | 0 | 0 | held |
| prose.longMemberChainLines | 0 | 0 | held |
| prose.deeplyIndentedLines | 0 | 0 | held |
| functionNames.overlongFunctionNames | 0 | 0 | held |
| accessorNames.gluedAccessorNames | 0 | 0 | held |
| conditions.tangledConditionLines | 0 | 0 | held |
| conditions.literalComparisonLines | 0 | 0 | held |
| designPatterns.predictedFilesMissing | 0 | 0 | held |
| siteDefinition.handRolledElements | 0 | 0 | held |
| siteDefinition.boxedContentWidgets | 0 | 0 | held |
| inputValidation.unvalidatedDoors | 0 | 84 | worse |
| inputValidation.looserLimits | 0 | 0 | held |
| connectorCoverage.commandsWithoutConnector | 36 | 35 | better |
| siteCoverage.commandsWithoutSite | 131 | 131 | held |

## Worst files by length

All files are within the limit.

Full detail, including every offender list, is in `audit.json`.
