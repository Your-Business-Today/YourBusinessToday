---
name: end-of-day
description: The end-of-day script for a repository on the project process — run the refactor round if one is due, check the connector covers what changed today, and leave a plain-English work log on the day's tasks in Your Business Today. Use when asked to "run end of day", "close the day", "end-of-day", or at the end of a working session on a repository.
---

# End of day

Five things close a day's work on a repository, in this order. All of it happens on the day's `fix/` or `feature/` branch, never on the default branch — if the working tree is on the default branch with changes in it, stop and move them to a branch named for the task first (`git switch -c fix/<slug>` carries uncommitted changes with it).

## 0. Bring the repository up to the latest kit

```
tools/refactor/bring_kit_up_to_date.sh
```

Before any other step, on the day's branch: the script compares the version the repository carries (`tools/refactor/kit-version`) with `VERSION` on the kit's `main`, never its staging. Level, it says so in one line, which goes in the day's summary. Behind, it runs the bootstrap from that `main` here; commit what it wrote on its own, `Carry kit <version>`, before anything else, and the audit and the gate in step 1 then run on the carried kit, retaking the baseline where the bootstrap says the reading changed. Where it cannot read the kit's `main` (exit 69), say so in the summary and go on.

## 1. The refactor round, if it is due

```
tools/refactor/deploys_since_baseline.sh
```

It counts the commits on the default branch since `tools/refactor/baseline.json` was last committed and says whether a round is due (ten commits unless the person or the project says otherwise). If it is due, finish step 4 for today's branch first, then run the `refactor-round` skill in full on its own `refactor/round-N` branch — a round never rides along on a fix or a feature. If it is not due, still run the audit and the gate:

```
python3 -m tools.refactor.audit.run_audit . --output tools/refactor/audit-output
python3 -m tools.refactor.audit.gate tools/refactor/baseline.json tools/refactor/audit-output/audit.json
```

The audit prints the code quality score; put it, and how it moved against the baseline's, in the day's summary. A failing gate on a day with no round means today's work moved a figure the wrong way. Fix what today introduced if it is small (a comment the name now carries, an `else` that wants an early return, a file that wants dividing at its seam); otherwise name the figure and the file in the summary so tomorrow starts with it. Never reset the baseline outside a round.

## 2. The connector covers what changed

Where the repository has an AI connector or MCP layer — actions and reads a person's Claude calls (in a .NET portal, the `Ai` tools and actions; in a SvelteKit product, the tools under `src/lib/server/mcp`) — every command, endpoint or page that changed today must be reachable through it: a new command has its action, a new read has its tool, a changed input has its changed schema, and every id an action takes is handed over by some read. List today's changes (`git diff --stat` and the day's commits), check each against the connector, and add what is missing now if it is a plain mirror of the page; what is more than that, name as a gap in the summary. A page-only feature is one the person's Claude cannot use. This step is the day's second look, not the rule's home: the rule is in `CLAUDE.md` and holds for every piece of work as it is built, and the audit's `connectorCoverage` lists each command the site offers that the connector does not, and `siteCoverage` each command the connector offers that the site does not, so start from `details.connectorCoverage` and `details.siteCoverage` in the reading step 1 took, then look for what a count cannot see: a read with no tool, an input whose schema did not follow.

## 3. The plain-English summary on the day's tasks

For each task worked today in Your Business Today (`find_tasks` on the project, or the tasks this session was logged against), post one message a non-technical reader can follow: what changed for them, in their words, one short paragraph — what they can now do, what looks different, what still waits on someone. Raise nothing: anything the task asked for that the day did not finish stays on that same task, which stays open, and the message says what is left; a fault noticed that no task asked for is raised as its own `FIX:`, and anything else noticed is left out. Post every question still open as a message waiting on whoever answers it (`post_message` with `waitingOn`, never a line in the summary), make sure the task carries its pull request (`set_task_branch` with `pullRequestUrl`) so it closes when that merges, and mark a finished task done unless its pull request will do so. The same goes for the chat or project thread the day ran in: it never stays open waiting on a person. Whatever someone still has to answer, approve or do is an ask on the task waiting on them (`askKind` information or setup; nobody is ever asked to test, and nothing is left open for a test), or a task in its business department assigned to them when it is a job they do — never a task titled with their name — and then the thread is closed. Where the day found a gap in the connector or a figure the gate holds against, it goes in that paragraph too, plainly. Where the day produced something a reader needs to see — a before-and-after screenshot, a report, an export — attach it to the task with `attach_file_to_task` and mention it in the message.

## 4. Commit, push and open the pull request

Commit what is left on the branch — one commit per verified step, each message a sentence about the domain — then `git push -u origin <branch>` and open the pull request into the base branch (`staging` where the repository has one, else the default branch) if it is not already open: title the task's title, body the day's summary from step 3 plus what is left. With the GitHub CLI, `gh pr create --base <base> --title "<task title>" --body "<summary>"`; without it, give the person the compare link the push printed. Merge it once its checks pass, as `CLAUDE.md` says. Put the pull request's link in the task's message from step 3.

End by telling the person, in two sentences, which branch and pull request the day's work is on, whether a round ran, and that the chat can be archived — saying what is still left on each task, if anything.
