# Live builds seen working

YBT does a project's deploy, so it knows which tasks went live and holds each one's story and details. A project's own machine (for a Jewel portal, the always-on Mac mini) looks at the live site and says what it saw of each. YBT keeps the list and the result; it never looks at a site itself.

## The list

A development task is on the project's list while it went live in the last 14 days (`daysABuildWaitsToBeSeen`) and no check is recorded for that going live. A task that goes live again is on it again. Nothing is queued or pushed: the list is read from `tasks.live_at` and `live_build_checks` each time it is asked for.

```
GET https://portal.yourbusiness.today/api/projects/<project id>/live-builds
Authorization: Bearer <the project's key>
```

answers `200 { "builds": [{ "taskId", "goalId", "title", "story", "details", "wentLiveAt" }] }`. The key is the project's own, the one its system reports errors with (`docs/project-errors.md`); a missing or wrong key is `401`.

## Saying what was seen

```
POST https://portal.yourbusiness.today/api/projects/<project id>/live-builds/<task id>
Authorization: Bearer <the project's key>
Content-Type: application/json

{ "lines": [{ "line": "…", "outcome": "Passed", "seen": "…" }] }
```

- `lines` holds 1 to 30 lines. `line` is one 'Done looks like' line of the build (1 to 500 characters), `outcome` is `Passed`, `Failed` or `Could not check`, and `seen` is what was on screen or why it could not be checked (1 to 1,000 characters). Nothing else is accepted and nothing is cut to fit: a value that does not fit is `400`, naming the field and its limit. The limits are stated once, in `src/lib/data/liveBuildChecks/buildSeenRules.ts`.
- The first check of a going live stands: it answers `200 { "isNewlyRecorded": true }`, the lines are posted on the task as a message, and a `Failed` line raises one `FIX:` on the project, under the task's goal, naming the task and what was seen. Sent again it answers `200 { "isNewlyRecorded": false }` and changes nothing, so a caller that was not sure its answer arrived sends it again.
- A task that is not on the list and was never checked is `404`.

## Why the connector has no tool for it

These two doors are a product's own system talking to YBT with the project's key, as a provider's webhook does, so the audit records them as exempt (`connectorCoverage.exemptGlobs`). A person reads the result on the task, in the site and through `read_task`.

## Where it lives

`src/lib/server/liveBuildChecks/` (the doors, the list, the record), `src/lib/data/liveBuildChecks/` (the limits, the validation, the wording), migration `0507_live_build_checks.sql` (one table, read and written by the service role alone).
