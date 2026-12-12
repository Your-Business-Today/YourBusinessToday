# Refactor audit

Generated 2026-12-12 09:39 UTC.

## Headline

**Code quality score 93.2%.** **0 of 7,712 source files are over the 100-line limit (0.0%)**; the worst file is 0 lines.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **99.9%** | **60** | |
| Files over the line limit | 0 in 7712 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 11882 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 10998 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0.02 | 99.9% | 8 | 20 |
| Explanatory comment lines | 0 in 288.2 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 0 in 288.2 thousand lines | 100.0% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 12934 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 288.2 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 288.2 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 11882 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 409 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **100.0%** | **20** | |
| Conditions with calls tangled inside calls | 0 in 10998 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 10998 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 11882 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **100.0%** | **8** | |
| Markup written by hand where a widget should be | 0 in 923 widget slots | 100.0% | 8 | 50% of widget slots |
| **Input validation** | | **100.0%** | **8** | |
| Doors that write without checking their input against the columns | 0 in 613 write doors | 100.0% | 8 | 50% of write doors |
| **Connector coverage** | | **48.0%** | **16** | |
| Commands the site offers that the connector does not | 39 in 280 site commands | 72.1% | 8 | 50% of site commands |
| Commands the connector offers that the site does not | 158 in 415 connector commands | 23.9% | 8 | 50% of connector commands |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## The repository by area

| Area | Files | Of which audited source | Source lines |
| --- | --- | --- | --- |
| backend | 2,349 | 2,336 | 78,181 |
| frontend | 1,603 | 1,473 | 48,548 |
| shared | 1,512 | 1,493 | 52,357 |
| tests | 1,425 | 1,403 | 64,502 |
| api | 991 | 990 | 43,993 |
| database | 362 | 8 | 254 |
| tooling | 174 | 9 | 370 |
| docs | 96 | 0 | 0 |
| infrastructure | 19 | 0 | 0 |
| **whole repository** | **8,531** | **7,712** | **288,205** |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 7712, totalLines: 288205, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 11882, elseBlocks: 0, ifBlocks: 10998, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 8, duplicatedLines: 55, totalLines: 292124, duplicatedPercentage: 0.02 |
| naming | bannedAbbreviationHits: 208, unprefixedBooleans: 25 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 1617, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 11882 |
| designPatterns | roleFamilies: 353, predictedFiles: 409, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 136, components: 1052, orphanComponents: 0, averagePageLines: 40 |
| siteDefinition | routes: 135, views: 1191, siteComponents: 1040, catalogue: 14, widgetUsages: 923, handRolledElements: 0, widgetSlots: 923, viewsWithHandRolled: 0, boxedContentWidgets: 0, designSheets: 9, designsLastChecked: 2026-12-06, brandCheckedAt: never |
| inputValidation | schemaTables: 332, limitedColumns: 0, writeDoors: 613, unvalidatedDoors: 0, looserLimits: 0 |
| connectorCoverage | connectorFiles: 953, siteCommands: 280, commandsWithoutConnector: 39 |
| siteCoverage | connectorCommands: 415, commandsWithoutSite: 158 |
| fileAreas | totalFiles: 8531, backend: 2349, frontend: 1603, shared: 1512, tests: 1425, api: 991, database: 362, tooling: 174, docs: 96, infrastructure: 19 |

## Against the baseline

| Ratcheted figure | Baseline | Now | Verdict |
| --- | --- | --- | --- |
| code quality score | 98.5% | 93.2% | — |
| fileLength.filesOverLimit | 0 | 0 | held |
| fileLength.worstFileLines | 0 | 0 | held |
| functionShape.functionsOverLimit | 0 | 0 | held |
| functionShape.elseBlocks | 0 | 0 | held |
| duplication.duplicatedPercentage | 0.02 | 0.02 | held |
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
| connectorCoverage.commandsWithoutConnector | 38 | 39 | worse |
| siteCoverage.commandsWithoutSite | None | 158 | — |

## Worst files by length

All files are within the limit.

Full detail, including every offender list, is in `audit.json`.
