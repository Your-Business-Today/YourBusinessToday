# Refactor audit

Generated 2026-12-13 07:51 UTC.

## Headline

**Code quality score 94.6%.** **0 of 8,476 source files are over the 100-line limit (0.0%)**; the worst file is 0 lines.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **99.9%** | **60** | |
| Files over the line limit | 0 in 8476 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 12954 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 12047 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0.03 | 99.9% | 8 | 20 |
| Explanatory comment lines | 0 in 314.43 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 0 in 314.43 thousand lines | 100.0% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 14127 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 314.43 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 314.43 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 12954 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 490 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **100.0%** | **20** | |
| Conditions with calls tangled inside calls | 0 in 12047 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 12047 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 12954 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **100.0%** | **8** | |
| Markup written by hand where a widget should be | 0 in 1188 widget slots | 100.0% | 8 | 50% of widget slots |
| **Input validation** | | **100.0%** | **8** | |
| Doors that write without checking their input against the columns | 0 in 668 write doors | 100.0% | 8 | 50% of write doors |
| **Connector coverage** | | **59.0%** | **16** | |
| Commands the site offers that the connector does not | 39 in 339 site commands | 77.0% | 8 | 50% of site commands |
| Commands the connector offers that the site does not | 138 in 467 connector commands | 40.9% | 8 | 50% of connector commands |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## The repository by area

| Area | Files | Of which audited source | Source lines |
| --- | --- | --- | --- |
| backend | 2,573 | 2,560 | 85,421 |
| frontend | 1,772 | 1,642 | 53,987 |
| shared | 1,641 | 1,620 | 56,344 |
| tests | 1,593 | 1,569 | 71,069 |
| api | 1,061 | 1,060 | 46,677 |
| database | 383 | 8 | 254 |
| tooling | 196 | 17 | 677 |
| docs | 106 | 0 | 0 |
| infrastructure | 19 | 0 | 0 |
| **whole repository** | **9,344** | **8,476** | **314,429** |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 8476, totalLines: 314429, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 12954, elseBlocks: 0, ifBlocks: 12047, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 14, duplicatedLines: 111, totalLines: 319395, duplicatedPercentage: 0.03 |
| naming | bannedAbbreviationHits: 213, unprefixedBooleans: 26 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 1857, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 12954 |
| designPatterns | roleFamilies: 383, predictedFiles: 490, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 160, components: 1173, orphanComponents: 0, averagePageLines: 40 |
| siteDefinition | routes: 159, views: 1336, siteComponents: 1161, catalogue: 14, widgetUsages: 1188, handRolledElements: 0, widgetSlots: 1188, viewsWithHandRolled: 0, boxedContentWidgets: 0, designSheets: 9, designsLastChecked: 2026-12-06, brandCheckedAt: never |
| inputValidation | schemaTables: 366, limitedColumns: 0, writeDoors: 668, unvalidatedDoors: 0, looserLimits: 0 |
| connectorCoverage | connectorFiles: 1017, siteCommands: 339, commandsWithoutConnector: 39 |
| siteCoverage | connectorCommands: 467, commandsWithoutSite: 138 |
| fileAreas | totalFiles: 9344, backend: 2573, frontend: 1772, shared: 1641, tests: 1593, api: 1061, database: 383, tooling: 196, docs: 106, infrastructure: 19 |

## Against the baseline

| Ratcheted figure | Baseline | Now | Verdict |
| --- | --- | --- | --- |
| code quality score | 93.2% | 94.6% | — |
| fileLength.filesOverLimit | 0 | 0 | held |
| fileLength.worstFileLines | 0 | 0 | held |
| functionShape.functionsOverLimit | 0 | 0 | held |
| functionShape.elseBlocks | 0 | 0 | held |
| duplication.duplicatedPercentage | 0.02 | 0.03 | worse |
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
| inputValidation.unvalidatedDoors | 0 | 0 | held |
| inputValidation.looserLimits | 0 | 0 | held |
| connectorCoverage.commandsWithoutConnector | 39 | 39 | held |
| siteCoverage.commandsWithoutSite | 158 | 138 | better |

## Worst files by length

All files are within the limit.

Full detail, including every offender list, is in `audit.json`.
