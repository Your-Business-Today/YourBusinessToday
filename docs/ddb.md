# DDB

DDB is a code-review agent still to be built: it will give a repository a *DDB score* that reflects what the developer behind the Juno live streams ([@junobuild](https://www.youtube.com/@junobuild)) cares about in code, and why he makes the choices he does. What it learns from is what he said: the transcripts of his live streams, kept here.

## Where the transcripts live

One markdown file per stream in `src/lib/server/ddb/transcripts/`, named for its YouTube video id (`EBQS13cR9q4.md`), with front matter and then the transcript a timestamped line at a time:

```
---
videoId: EBQS13cR9q4
title: Add Google Sign-In to Your Juno App
streamed: Streamed live on 17 Nov 2025
url: https://www.youtube.com/watch?v=EBQS13cR9q4
---
[0:00] Everybody welcome in this new episode of Juno Live. ...
[0:08] the last time and ...
```

`src/lib/server/ddb/ddbTranscripts.ts` reads every file in the folder at build time with Vite's `import.meta.glob`, so the transcripts ship inside the deploy and nothing reads a disk or a database at run time. A file whose front matter leaves a field out, whose name is not its video id, or whose video id is not an eleven-character YouTube one fails the build and the tests, with the file named.

## Adding a transcript

Drop the file into the folder, named and laid out as above, and open a pull request. `ddbTranscripts.test.ts` reads every file there. The page check opens `/admin/ddb/lvGM0jPmxEA`, a stream in which nobody says a word the check takes for code (`undefined`, `null`, a snake_case name), so that stream stays in the folder or the agreement in `src/lib/tests/pageChecks/agreements/adminDdb.ts` moves to another such stream.

## Reading them

Administrators only, on the site and through the connector alike:

- **`/admin/ddb`** lists every stream with when it streamed, its words and a link to YouTube; **`/admin/ddb/<videoId>`** shows one transcript in full. Both are linked from the admin page.
- **`list_ddb_transcripts`** gives each stream's `videoId`, title, when it streamed, its YouTube address and its word count.
- **`get_ddb_transcript`** gives one stream's text by `videoId`, a part of up to 80,000 characters at a time: `offset` and `length` choose the part, and the answer gives `totalLength` and `nextOffset`, the offset of the next part, or null at the end.
