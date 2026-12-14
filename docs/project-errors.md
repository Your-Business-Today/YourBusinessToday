# A project's error log

Every project has an Errors page in Development (`/projects/<id>/errors`): the errors its own system reported, the open ones first, each the most recently seen first. YBT keeps this log itself and uses no third-party error service.

## How a system reports an error

The project's owner makes a reporting key on the Errors page, or their Claude does with `make_project_error_key`. The key is shown once; YBT keeps only its SHA-256, and making a new key stops the old one working.

The system then sends each error to the door:

```
POST https://portal.yourbusiness.today/api/projects/<project id>/errors
Authorization: Bearer <key>
Content-Type: application/json

{ "whatFailed": "…", "whereFailed": "…", "occurredAt": "2026-12-13T16:30:00Z", "release": "…", "signedInRole": "…" }
```

- `whatFailed` and `whereFailed` are required, 1 to 500 characters each: the exception's message and the route, page or function it came from.
- `occurredAt` is optional, an ISO date and time; left out, the time it arrived is used. A time more than five minutes ahead of YBT's clock is refused.
- `release` (at most 100 characters) and `signedInRole` (at most 100) are optional.
- Nothing else is accepted. A report never carries a client's record contents or personal details, and a field the door does not know is refused, so they have nowhere to arrive.

The door answers `200 { "errorId": "…" }` when the report is counted in, `401` for a missing or wrong key, `400` naming the field and its limit for a value that does not fit, and `413` for a report over 8,000 characters. Nothing is cut to fit. The limits are stated once, in `src/lib/data/projectErrors/projectErrorRules.ts`, and the migration's checks are held to them by `projectErrorsMigration.test.ts`.

## One line per error

The same failure in the same place (`whatFailed` and `whereFailed`) is one line, counted: `record_project_error` adds one to its count, keeps the earliest first seen and the latest last seen, and takes the release and role of the latest report. A resolved error that happens again is open again.

## Where it lives

- `migrations/0390_project_errors.sql`: `project_errors`, `project_error_keys` and `record_project_error`. The people on a project read its log; only the service role writes.
- `src/lib/server/projectErrors/`: the key, the door and the reads.
- `src/lib/server/mcp/actions/projectErrorActions.ts`: the connector's actions.

YBT's own server errors are kept apart, in `server_errors` (`src/lib/server/serverErrors/`): one row per failure a person saw, under the reference its error page showed them, read by administrators. The project error log answers a different question, which errors a client's system keeps throwing, so it is a log of its own beside that one rather than an extension of it.

## Notices and resolving

A new error, or a resolved one that happens again, rings the bell of the project's owner and every member, as a message on a task does (`migrations/0391_project_error_notices.sql`). One unread notice per person per error: an error reported a thousand times rings once until it is read. Opening the notice marks it read for that person and opens the Errors page.

Anyone on the project marks an open error resolved, with *Mark resolved* on the page or `resolve_project_error` through the connector; both call `resolveProjectError`. Resolving deletes the error's notices for everyone, as a task marked done clears its own, and the line stays in the log as resolved. The connector self-check reads `list_project_errors` on every production deploy.
