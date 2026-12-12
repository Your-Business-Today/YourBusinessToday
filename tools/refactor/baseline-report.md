# Refactor audit — baseline after round 23

Generated 2026-12-12 from refactor/round-23, cut from staging at 19ed6d5d, replacing the baseline after round 22 (1dcb5ddc).

## Headline

**Code quality score 97.5% → 98.5%.** The score stood at 99.9% after round 22; kit 1.62.0 then began measuring whether the connector mirrors the site, and the first reading found 69 commands the site offers that the connector does not reach. This round brought that to 38 and duplication from 0.04% to 0.02%: 14 clone pairs became 8. Every other figure held at zero. **0 of 7,712 source files are over the 100-line limit (0.0%)**; the worst file is 0 lines.

The widgets' designs: there is a design index. The brand sheet is `docs/design/brand.md`, and the site has never been checked against it. 9 of the 14 catalogue widgets have a design sheet, and the widgets were last checked against those sheets on 2026-12-06. A round reports these and does not run them. To run them, say *"Check the site against the brand"* or *"Check the widgets against their designs"* (widget-design).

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
| Doors that write without checking their input against the columns | 0 in 604 write doors | 100.0% | 8 | 50% of write doors |
| **Connector coverage** | | **78.3%** | **8** | |
| Commands the site offers that the connector does not | 38 in 350 site commands | 78.3% | 8 | 50% of site commands |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 7712, totalLines: 288196, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 11882, elseBlocks: 0, ifBlocks: 10998, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 8, duplicatedLines: 55, totalLines: 292115, duplicatedPercentage: 0.02 |
| naming | bannedAbbreviationHits: 208, unprefixedBooleans: 25 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 1617, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 11882 |
| designPatterns | roleFamilies: 353, predictedFiles: 409, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 136, components: 1052, orphanComponents: 0, averagePageLines: 40 |
| siteDefinition | routes: 135, views: 1191, siteComponents: 1040, catalogue: 14, widgetUsages: 923, handRolledElements: 0, widgetSlots: 923, viewsWithHandRolled: 0, boxedContentWidgets: 0, designSheets: 9, designsLastChecked: 2026-12-06, brandCheckedAt: never |
| inputValidation | schemaTables: 332, limitedColumns: 0, writeDoors: 604, unvalidatedDoors: 0, looserLimits: 0 |
| connectorCoverage | connectorFiles: 1237, siteCommands: 350, commandsWithoutConnector: 38 |
| fileAreas | totalFiles: 8531, backend: 2349, frontend: 1603, shared: 1512, tests: 1425, api: 991, database: 362, tooling: 174, docs: 96, infrastructure: 19 |

## Round 23 — the connector's doors are named, and five repeated pieces get one home each

The plan had 71 steps: one shared `load`, 69 commands the connector does not reach, and the sweep of duplication. The gate was green on `staging` before the first change. Nothing changed behaviour, and the schema is untouched.

- **Give `load` one home:** the draft invoice page and the billing schedule page each wrote the same `load`. `loadMoneyInForm` in `src/lib/server/books/presses/moneyInForm.ts` is now the one, and both pages name it.
- **Commands the site offers that the connector does not: 69 → 38, by the rules alone:**
  - **The connector's own doors:** `connectorCoverage.connectorGlobs` named `src/routes/mcp`, which this repository does not have. It now names `src/routes/api/mcp`, the demo's `api/demo/<token>/mcp` and the protected-resource pages beside them.
  - **The doors the connector can never be:** `connectorCoverage.exemptGlobs` holds Stripe's webhook, GitHub's webhook and the OAuth sign-in doors, as the plan allows, and the cron door Vercel's timer knocks with `CRON_SECRET`. The last is this round's judgement: what only the timer runs is the timer's own bookkeeping, a person's Claude is never the timer, and a change to a timed job waits on Requested in any case. Taking `src/routes/api/watch/*/+server.ts` out of the list puts those commands back in the plan.
- **Left, with what stopped it: the other 38 commands.** Each needs either a new connector action, which is new behaviour and so outside a round, or a change to how the site writes. None was built. They fall into four kinds:
  - **The connector already does the job by a second command (11):** the admin page's `deleteUserAccount`, `getAdminUserList`, `setAccountRestriction` and `setStaffAccess`, the three build model commands (`saveBuildModel`, `removeBuildModel`, `setReviewModel`), `saveDisplayName`, `setTaskDueDate`, `listChatRoomsWithUnread` and `findSalesRecords`. The site runs these as the signed-in person, most through a database function, and the connector runs a twin as the service (`setStaffAccessFor`, `deleteAccountFor`, `writeBuildModel`, `saveDisplayNameFor`). Making them one command changes how one side writes.
  - **A person's own consent or an outsider's door (11):** `keepPackSignature` and `keepPackComment`, `acceptFirstTerms`, `recordTermsAcceptance`, `optOutOfApproaches`, `unsubscribeFromNewsletter`, `recordNewsletterSignUp`, `recordWebsiteEnquiry`, `saveBooking`, `sendMeetingInvites` and `createDemoBusiness`. The rules exempt only a sign-in or a provider's webhook, so these wait for the owner's word.
  - **Lining up and sending approaches (3):** `writeLinedUp`, `clearLinedUp` and `writeApproachSending`. The working doctrine says no action lines an email up, so the connector leaves these out on purpose.
  - **What the connector does not offer yet (13):** the bank feed's token (`keepBankFeedToken`, `forgetBankFeed`), the chat whiteboards and template rooms (`createChatWhiteboard`, `saveChatWhiteboard`, `seedTemplateRooms`, `readRoomsOpeningTheTemplates`), the territory cover (`askForCover`, `saveReadingOrder`, `readTerritoryCoverage`), the filings read from the Pipeline (`storeFilings`, `recordCompanyChecked`), `markSubjectNotificationsRead` and `recordPersonFile`.
- **Duplication %: 0.04 → 0.02, all in tests:**
  - **The Deadlines migrations:** `expectDeadlinesModuleReadOnly` and `expectMigrationOnlyAdds` in `deadlinesMigration.fixture.ts` serve the three migration tests.
  - **The task across projects:** `taskOn` lives in `projects/globalTask.fixture.ts`, and the company scope and waiting-on-you fixtures both take it from there.
  - **The called meeting:** `calledMeetingRecord` in the Boardroom meeting fixtures serves the record paper and the brief tests.
  - **Brand content:** `findContentPieceModule` in `brandContentFixtures.ts` stands in for `findContentPiece` in the read and the channel tests.
- **A test fixture is recorded as no door:** `inputValidation.exemptGlobs` gains `src/**/*.fixture.ts` beside the test files. Eleven of the 615 write doors counted were fixtures under the connector's folder, which no caller reaches. The count is now 604, and every one still checks its input.
- **Put back:** none.
- **Held:** every ratcheted figure, with the gate green after each step: files and functions over the limit, else blocks, comments, magic values, member chains, deep indentation, overlong names, orphans, the predicted files, widget adoption and input validation.
- **Division signature:** three files were added, two fixtures and `moneyInForm.ts`, and none is over the limit.
- **Left for the next round:** 8 clone pairs of six to eight lines, all in tests. Each is a run of mocks that reads the test's own world, or a block of imports two tests happen to share.

## The journey so far

| Figure | 2 Dec 2026 | After round 20 | After round 21 | After round 22 | After round 23 |
| --- | --- | --- | --- | --- | --- |
| Code quality score | 99.8% | **99.9%** | **99.9%** | **99.9%** | 98.5% † (97.5% at the start of the round) |
| Prose | — | 99.8% | **100.0%** | **100.0%** | **100.0%** |
| Connector coverage | — | — | — | — | 78.3% (64.2% at the start of the round) |
| Worst file | 0 | **0** | **0** | **0** | **0** |
| Duplication % | 0.42 | **0.14** | 0.18 (0.19 at the start of the round) | **0.03** (0.18 at the start of the round) | **0.02** (0.04 at the start of the round) |
| Else blocks | 0 | **0** | **0** | **0** | **0** |
| Functions over the limit | 0 | **0** | **0** | **0** | **0** |
| Files over the limit | 0 | **0** | **0** | **0** | **0** |

† The score fell between rounds because kit 1.62.0 added connector coverage to it, not because any figure got worse; within the round it rose.

## Worst files by length

All files are within the limit.

Full detail, including every offender list, is in `audit.json`.

## Next round, named

The new plan has 39 steps: the 38 commands above, then duplication at 0.02%. Its first five are the admin page's four commands (`deleteUserAccount`, `getAdminUserList`, `setAccountRestriction`, `setStaffAccess`) and `writeLinedUp`. No file is over the limit, so there is no worst file; the next round turns on what the owner decides for the four kinds of command.
