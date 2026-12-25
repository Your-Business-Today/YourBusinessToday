# Refactor audit

Generated 2026-12-25 12:39 UTC.

## Headline

**Code quality score 94.3%.** **0 of 10,938 source files are over the 100-line limit (0.0%)**; the worst file is 0 lines.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **99.9%** | **60** | |
| Files over the line limit | 0 in 10938 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 16198 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 14634 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0.07 | 99.7% | 8 | 20 |
| Explanatory comment lines | 0 in 404.31 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 13 in 404.31 thousand lines | 99.8% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 17825 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 404.31 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 404.31 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 16198 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 759 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **100.0%** | **20** | |
| Conditions with calls tangled inside calls | 0 in 14634 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 14634 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 16198 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **100.0%** | **8** | |
| Markup written by hand where a widget should be | 0 in 1980 widget slots | 100.0% | 8 | 50% of widget slots |
| **Input validation** | | **78.0%** | **8** | |
| Doors that write without checking their input against the columns | 84 in 763 write doors | 78.0% | 8 | 50% of write doors |
| **Connector coverage** | | **68.0%** | **16** | |
| Commands the site offers that the connector does not | 35 in 412 site commands | 83.0% | 8 | 50% of site commands |
| Commands the connector offers that the site does not | 129 in 548 connector commands | 52.9% | 8 | 50% of connector commands |
| **Story** | | **not measured** | **0** | |
| Places the code does not read as its story | not measured | not measured | — | 5 per thousand lines read |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## The repository by area

| Area | Files | Of which audited source | Source lines |
| --- | --- | --- | --- |
| backend | 3,159 | 3,146 | 102,490 |
| shared | 2,331 | 2,309 | 84,822 |
| frontend | 2,328 | 2,198 | 68,087 |
| tests | 2,097 | 2,068 | 95,274 |
| api | 1,193 | 1,192 | 52,706 |
| database | 445 | 8 | 254 |
| tooling | 209 | 17 | 677 |
| docs | 166 | 0 | 0 |
| infrastructure | 20 | 0 | 0 |
| **whole repository** | **11,948** | **10,938** | **404,310** |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 10938, totalLines: 404310, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 16198, elseBlocks: 0, ifBlocks: 14634, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 33, duplicatedLines: 279, totalLines: 411804, duplicatedPercentage: 0.07 |
| naming | bannedAbbreviationHits: 319, unprefixedBooleans: 42 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 13 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 2792, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 16198 |
| designPatterns | roleFamilies: 459, predictedFiles: 759, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 296, components: 1627, orphanComponents: 0, averagePageLines: 35 |
| siteDefinition | routes: 295, views: 1928, siteComponents: 1614, catalogue: 14, widgetUsages: 1980, handRolledElements: 0, widgetSlots: 1980, viewsWithHandRolled: 0, boxedContentWidgets: 0, designSheets: 9, designsLastChecked: 2026-12-06, brandCheckedAt: never |
| inputValidation | schemaTables: 428, limitedColumns: 517, writeDoors: 763, unvalidatedDoors: 84, looserLimits: 0 |
| connectorCoverage | connectorFiles: 1134, siteCommands: 412, commandsWithoutConnector: 35 |
| siteCoverage | connectorCommands: 548, commandsWithoutSite: 129 |
| story | skipped: no readability reading yet: say "Run the readability test" to take one |
| fileAreas | totalFiles: 11948, backend: 3159, shared: 2331, frontend: 2328, tests: 2097, api: 1193, database: 445, tooling: 209, docs: 166, infrastructure: 20 |

## Against the baseline

| Ratcheted figure | Baseline | Now | Verdict |
| --- | --- | --- | --- |
| code quality score | 94.2% | 94.3% | — |
| fileLength.filesOverLimit | 0 | 0 | held |
| fileLength.worstFileLines | 0 | 0 | held |
| functionShape.functionsOverLimit | 0 | 0 | held |
| functionShape.elseBlocks | 0 | 0 | held |
| duplication.duplicatedPercentage | 0.06 | 0.07 | worse |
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
| inputValidation.unvalidatedDoors | 84 | 84 | held |
| inputValidation.looserLimits | 0 | 0 | held |
| connectorCoverage.commandsWithoutConnector | 35 | 35 | held |
| siteCoverage.commandsWithoutSite | 131 | 129 | better |

## Worst files by length

All files are within the limit.

Full detail, including every offender list, is in `audit.json`.
