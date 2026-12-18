# Refactor audit — baseline v24, after round 24

Generated 2026-12-18 from refactor/round-24, cut from staging at 32b7026a, replacing the baseline after round 23 (adopted from drift at the start of this round, bc483112). Kit 1.71.3, level with the kit's released main (1.72.0 is still on the kit's staging, so it is not carried).

The widgets' designs: a design index exists (9 of 14 catalogue widgets have a sheet); the site has never been checked against the brand, and the widgets were last checked against their sheets on 2026-12-06. Say *"Check the site against the brand"* or *"Check the widgets against their designs"* (`widget-design`) to run them; a round does not.

## Headline

**Code quality score 95.4% → 95.5%.** 0 of 10,671 source files are over the 100-line limit; the worst file is 0 lines. Duplication 0.07% → 0.06% (31 → 27 clone pairs); commands the connector offers that the site does not 133 → 131, and commands the site offers that the connector does not 38 → 36.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **99.9%** | **60** | |
| Files over the line limit | 0 in 10671 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 15675 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 14173 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0.06 | 99.7% | 8 | 20 |
| Explanatory comment lines | 0 in 392.71 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 13 in 392.71 thousand lines | 99.8% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 17277 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 392.71 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 392.71 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 15675 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 741 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **100.0%** | **20** | |
| Conditions with calls tangled inside calls | 0 in 14173 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 14173 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 15675 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **100.0%** | **8** | |
| Markup written by hand where a widget should be | 0 in 1924 widget slots | 100.0% | 8 | 50% of widget slots |
| **Input validation** | | **100.0%** | **8** | |
| Doors that write without checking their input against the columns | 0 in 745 write doors | 100.0% | 8 | 50% of write doors |
| **Connector coverage** | | **66.0%** | **16** | |
| Commands the site offers that the connector does not | 36 in 392 site commands | 81.6% | 8 | 50% of site commands |
| Commands the connector offers that the site does not | 131 in 529 connector commands | 50.5% | 8 | 50% of connector commands |
| **Story** | | **not measured** | **0** | |
| Places the code does not read as its story | not measured | not measured | — | 5 per thousand lines read |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 10671, totalLines: 392712, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 15675, elseBlocks: 0, ifBlocks: 14173, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 27, duplicatedLines: 226, totalLines: 400018, duplicatedPercentage: 0.06 |
| naming | bannedAbbreviationHits: 294, unprefixedBooleans: 38 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 13 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 2636, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 15675 |
| designPatterns | roleFamilies: 450, predictedFiles: 741, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 287, components: 1602, orphanComponents: 0, averagePageLines: 35 |
| siteDefinition | routes: 286, views: 1894, siteComponents: 1589, catalogue: 14, widgetUsages: 1924, handRolledElements: 0, widgetSlots: 1924, viewsWithHandRolled: 0, boxedContentWidgets: 0, designSheets: 9, designsLastChecked: 2026-12-06, brandCheckedAt: never |
| inputValidation | schemaTables: 414, limitedColumns: 0, writeDoors: 745, unvalidatedDoors: 0, looserLimits: 0 |
| connectorCoverage | connectorFiles: 1112, siteCommands: 392, commandsWithoutConnector: 36 |
| siteCoverage | connectorCommands: 529, commandsWithoutSite: 131 |
| story | skipped: no readability reading yet: say "Run the readability test" to take one |
| fileAreas | totalFiles: 11655, backend: 3068, frontend: 2293, shared: 2289, tests: 2022, api: 1165, database: 431, tooling: 203, docs: 164, infrastructure: 20 |

## Round 24 — six repeated functions get one home, and the admin page shares the connector's standing commands

The gate failed at the start on duplication alone (0.06% → 0.07% since round 23, from features merged since), so the reading was adopted as the baseline first ("Baseline v24: adopted from drift"). The round then took the plan's first eight steps in order: all six of Pass 3, then the first two of Pass 5. No readability reading exists yet, so there was no Pass 0.

- **Give `sourceFilesUnder` one home**: three tests that walk the source folder (`callsNoAiModel`, `replyToAddresses`, `migrationWaitPlaces`) each carried the same walker; it moves to `src/lib/server/testing/sourceFilesUnder.ts` and all three import it.
- **Give `registerForVat` one home**: the VAT-registered company, and the laptop cost both VAT cost tests record, move into `booksExpenseWorld.fixture.ts`, the expense world both tests already stand on.
- **Give `parsedJsonOrNull / savedFromText` one home**: `savedFromText` was `parsedJsonOrNull` under another name; Trade Ready's page and connector action now call `parsedJsonOrNull` from `$lib/data/jsonText`, and `savedFromText` is deleted (no other caller).
- **Give `datedFirst / dueOrderOf` one home**: the archive's unpaid purchase lines and H&S actions ordered dates the same way, blanks last; one `datedFirst` in `src/lib/legacyArchives/jbb/datedFirst.ts` serves both.
- **Give `isoDateOf` one home**: CIS tax months import Trade Ready's `isoDateOf` from `tradeReadyFormatting.ts` instead of keeping a copy.
- **Give `rowsOfMeeting` one home**: the boardroom actions reader imports `rowsOfMeeting.ts` instead of carrying a private copy.
- **Give the site `setStaffAccessFor` and `setAccountRestrictionFor`**: the admin page already had Staff and Restrict presses, but they ran a second version of each command (the `admin_set_staff` and `admin_set_restriction` rpcs by email) while the connector ran `setAccountStanding.ts`. The page's two actions move to `src/routes/admin/accountStandingActions.ts` and call the same commands the connector does, after `requireAdmin`; `setStaffAccess.ts` and `setAccountRestriction.ts` had no other caller and are deleted. The rpcs stay in the database (no schema change). One visible difference: an email nobody has is now refused with "No account has that email address." where the rpc quietly changed nothing. A test covers both presses.
- **Held**: files and functions over the limit, worst file, else blocks, comments, magic values (13), member chains, deep indentation, overlong names, tangled and literal conditions, glued accessors, orphans, predicted files, hand-rolled widgets and unvalidated doors all held.
- **Division signature**: none; two files were added (the shared walker and `datedFirst`) and two deleted.

## The journey so far

| Figure | 2 Dec 2026 | After round 20 | After round 21 | After round 22 | After round 23 | After round 24 |
| --- | --- | --- | --- | --- | --- | --- |
| Code quality score | 99.8% | **99.9%** | **99.9%** | **99.9%** | 98.5% † | **95.5%** † (95.4% at the start of the round) |
| Prose | — | 99.8% | **100.0%** | **100.0%** | **100.0%** | **100.0%** |
| Connector coverage | — | — | — | — | 78.3% | **66.0%** † (65.2% at the start of the round) |
| Worst file | 0 | **0** | **0** | **0** | **0** | **0** |
| Duplication % | 0.42 | **0.14** | 0.18 | **0.03** | **0.02** | **0.06** (0.07 at the start of the round) |
| Else blocks | 0 | **0** | **0** | **0** | **0** | **0** |
| Functions over the limit | 0 | **0** | **0** | **0** | **0** | **0** |
| Files over the limit | 0 | **0** | **0** | **0** | **0** | **0** |

† The score fell between rounds because later kits (1.63.0 onwards) count the connector's commands with no press on the site, and new features added more of them, not because any code figure got worse; within the round it rose.

## Worst files by length

All files are within the limit.

## Next round, named

The new plan is all Pass 5, connector coverage: give the site `openBatchId`, `replaceDraftWording`, `insertApproach`, `takeOutDraftsTo` (the approach writers) and `rewriteApproachClose`. The worst file is still 0 lines over the limit.
