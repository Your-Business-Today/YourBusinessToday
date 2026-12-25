# Refactor audit — baseline v25, after round 25

Generated 2026-12-25 from claude/project-thread-lycd7p, cut from staging at 7f5c8be0, replacing the v24 baseline. Kit 1.73.10, carried at the start of the round.

The widgets' designs: a design index exists (9 of 14 catalogue widgets have a sheet); the site has never been checked against the brand, and the widgets were last checked against their sheets on 2026-12-06. Say *"Check the site against the brand"* or *"Check the widgets against their designs"* (`widget-design`) to run them; a round does not.

## Headline

**Code quality score 94.3% → 94.6%.** 0 of 10,962 source files are over the 100-line limit; the worst file is 0 lines. Commands the connector offers that the site does not 129 → 120, so connector coverage rose 68.0% → 69.7%. Duplication held at 0.07%.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **99.9%** | **60** | |
| Files over the line limit | 0 in 10962 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 16213 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 14649 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0.07 | 99.7% | 8 | 20 |
| Explanatory comment lines | 0 in 404.98 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 13 in 404.98 thousand lines | 99.8% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 17846 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 404.98 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 404.98 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 16213 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 759 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **100.0%** | **20** | |
| Conditions with calls tangled inside calls | 0 in 14649 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 14649 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 16213 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **100.0%** | **8** | |
| Markup written by hand where a widget should be | 0 in 1993 widget slots | 100.0% | 8 | 50% of widget slots |
| **Input validation** | | **78.0%** | **8** | |
| Doors that write without checking their input against the columns | 84 in 763 write doors | 78.0% | 8 | 50% of write doors |
| **Connector coverage** | | **69.7%** | **16** | |
| Commands the site offers that the connector does not | 35 in 419 site commands | 83.3% | 8 | 50% of site commands |
| Commands the connector offers that the site does not | 120 in 546 connector commands | 56.0% | 8 | 50% of connector commands |
| **Story** | | **not measured** | **0** | |
| Places the code does not read as its story | not measured | not measured | — | 5 per thousand lines read |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 10962, totalLines: 404982, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 16213, elseBlocks: 0, ifBlocks: 14649, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 33, duplicatedLines: 276, totalLines: 412552, duplicatedPercentage: 0.07 |
| naming | bannedAbbreviationHits: 319, unprefixedBooleans: 42 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 13 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 2797, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 16213 |
| designPatterns | roleFamilies: 459, predictedFiles: 759, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 296, components: 1633, orphanComponents: 0, averagePageLines: 35 |
| siteDefinition | routes: 295, views: 1934, siteComponents: 1620, catalogue: 14, widgetUsages: 1993, handRolledElements: 0, widgetSlots: 1993, viewsWithHandRolled: 0, boxedContentWidgets: 0, designSheets: 9, designsLastChecked: 2026-12-06, brandCheckedAt: never |
| inputValidation | schemaTables: 428, limitedColumns: 517, writeDoors: 763, unvalidatedDoors: 84, looserLimits: 0 |
| connectorCoverage | connectorFiles: 1134, siteCommands: 419, commandsWithoutConnector: 35 |
| siteCoverage | connectorCommands: 546, commandsWithoutSite: 120 |
| story | skipped: no readability reading yet: say "Run the readability test" to take one |
| fileAreas | totalFiles: 11971, backend: 3167, frontend: 2335, shared: 2334, tests: 2101, api: 1193, database: 445, tooling: 210, docs: 166, infrastructure: 20 |

## Round 25 — the meeting page takes on what only a Claude could do, and an email's close can be rewritten from its card

The gate passed at the start, so no drift was adopted. The round took the plan's steps in order: its two repeated functions, then Pass 5, connector coverage, through the approach writers and the boardroom's meeting. No readability reading exists yet, so there was no Pass 0.

- **Give the JSON object reading one home**: the live build door and the error report door each parsed sent text and checked it was an object; both now call `parsedObjectOrNull` in `src/lib/data/jsonText.ts`.
- **Give the start of a UK day one home**: `ukMidnightOf` moves into `src/lib/data/ukClock.ts`, with a test; the review week, scoreboard week, failure period and Starling reader use it.
- **`openBatchId`, `insertApproach`**: a firm's first email is written from its research findings by a person's Claude and nobody else, so `approachBatchWriter.ts` becomes `draftedApproachWriter.ts`, holds both, and is recorded in `rules.json` as the connector's own. Rewording and taking out drafts keep their presses.
- **Give the site `rewriteApproachClose`**: the firm card gains "Rewrite the close" under the email's words. The command now refuses a close that would take the email past its 5,000 characters, naming the limit, for the page and the connector alike.
- **Give the site `rewordAgendaItem` and `withdrawAgendaItem`**: the meeting's page gains "Change this item".
- **Give the site `insertDecisionRule`**: the meeting's facts gain "Our articles say otherwise", beside the rule in force.
- **Give the site `insertMinutesVersion`**: the minute-taker gains "Write them yourself", beside asking their Claude.
- **Give the site `insertNotePaper` and `grantPaperUpload`**: the meeting's page gains "Add a paper", a written note or a file.
- **One answer type for the board**: five private copies of what a boardroom command says back become `seatAnswer.ts`, and the meeting page's forms are one bundle, `meetingPageFormActions.ts`. What the connector says is unchanged.
- **Two pages the page check had never opened**: the shared changes reach the Boardroom list and the sales Scoreboard, so both gain an agreement with made-up data. The Scoreboard scrolled sideways on a phone; its two tables now stack as cards there.
- **Put back**: none.
- **Held**: files and functions over the limit, worst file, else blocks, comments, magic values, member chains, deep indentation, overlong names, tangled and literal conditions, glued accessors, orphans, predicted files, hand-rolled widgets, commands without a connector (35) and unvalidated doors (84) all held.
- **Not agreed for the page check**: a closed meeting, because the minutes prompt already on that page shows a record's id, which the check faults. The new minutes form was opened and posted there by hand.
- **Division signature**: none.

## The journey so far

| Figure | 2 Dec 2026 | After round 20 | After round 21 | After round 22 | After round 23 | After round 24 | After round 25 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Code quality score | 99.8% | **99.9%** | **99.9%** | **99.9%** | 98.5% † | **95.5%** † | **94.6%** † (94.3% at the start of the round) |
| Prose | — | 99.8% | **100.0%** | **100.0%** | **100.0%** | **100.0%** | **100.0%** |
| Input validation | — | — | — | — | — | **100.0%** | 78.0% † (the same at the start of the round) |
| Connector coverage | — | — | — | — | 78.3% | **66.0%** † | **69.7%** (68.0% at the start of the round) |
| Worst file | 0 | **0** | **0** | **0** | **0** | **0** | **0** |
| Duplication % | 0.42 | **0.14** | 0.18 | **0.03** | **0.02** | **0.06** | 0.07 (the same at the start of the round) |
| Else blocks | 0 | **0** | **0** | **0** | **0** | **0** | **0** |
| Functions over the limit | 0 | **0** | **0** | **0** | **0** | **0** | **0** |
| Files over the limit | 0 | **0** | **0** | **0** | **0** | **0** | **0** |

† The score fell between rounds because the measure grew, not because a round made the code worse: later kits count the connector's commands with no press on the site, and since round 24 the audit reads this repository's column limits (0 → 505 limited columns), which showed 84 write doors that do not check against them. Within each round the score rose.

## Worst files by length

All files are within the limit.

## Next round, named

The new plan carries on with Pass 5, connector coverage: give the site `insertRecordPaper`, `insertBoardroomRoom` and `insertHeldContribution` (the boardroom), then `addCostCentreMember` and `claimLoanPosting` (the shared costs). The worst file is still 0 lines over the limit.
