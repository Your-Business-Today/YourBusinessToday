# Background runs

Moved from PROJECT.md on 12 Dec 2026, so that every session no longer reads it; PROJECT.md keeps the rules and points here.

## Long outside work runs in the background, never inside a person's request

A button or connector call whose work waits on an outside service (Companies House, postcodes.io, Overture Maps) or takes minutes (an organisation's export) never does that work inside its own request: it starts the work as its own run through the watch door and answers at once (`startBackgroundRun`, in `src/lib/server/backgroundRuns/`). It knocks `/api/watch/<source>` with the `CRON_SECRET` the crons use and lets go once the run is on the watch run log, so the run carries on in the door's own function, up to its five minutes. A source for one record is named with the record's key after a prefix (`patch_companies:<territory>`, `cash_screen:<screen>`, `organisation_export:<organisation>:<person>`), and the door looks the record up before it runs anything (`recordWatchSources.ts`).

- **A run already going is said, and nothing new starts.** The latest run of the source with no finish and no note, younger than the door's limit, is going (`standingOf`).
- **The page shows how far it has got.** Pick more now keeps its stage on the run's marker, and the Pipeline reads the run every few seconds while it goes, then reloads once; the organisation's Data tab does the same for its export and signs the latest export's links when Download is pressed.
- **A connector call says how the run before went and starts the next** (`describeBackgroundStart`), and names where to read what it wrote.
