---
name: readability-test
description: Read the code as prose — read a repository file by file and across files, as a story about its domain, and write tools/refactor/readability.md, every place where a line does not read as a sentence, where a file's story skips a step, where two parts contradict each other, and where a story a user would expect is missing, each naming the file, the place and what is wrong in plain words. Read-only, no branch, no pull request; the next code quality check scores it. Use when the person says "Run the readability test", "read the code as prose", "does the code read as a story", "where does the story have a gap", or asks whether a part of the code tells its story. Not for the counted rules (the audit reading and "Run the code quality check" give those) and not for fixing what it finds: that is "Refactor the repo".
---

# The readability test

The audit counts what a machine can count: long files, raw literals, tangled conditions, chains. It cannot tell whether the code *means* anything. This test reads the code the way *How I Write Code* says a reader should: as prose that tells the story of its domain. Language is where the logic shows, so a sentence that does not parse, a step the story jumps over, two passages that disagree, or a chapter the reader expects and never finds, is a gap or a mistake in the understanding behind the code, and that is where refactoring should start. The result is `tools/refactor/readability.md`.

It **reads** and changes no code. It needs no branch: run it on whatever is checked out and commit nothing; the two files it writes stay in the working tree and are published by the next code quality check or refactor round, which commit them. It does not fix what it finds and it raises no task: what it finds is what a refactor round, or the person, decides to work.

## 1. Take the stories first

A repository is the sum of its stories (*How to Approach a Codebase*), so the test reads against them, not against the files in folder order. Walk the chain backwards: from `PROJECT.md`, the README, the routes and views, the connector's tools and the commands, write down the stories the code tells, one line each, *as X, I want Y, so that Z*, in the repository's own words. Note beside each the view, the command or query, and the files that carry it. A file that belongs to no story is noted too: it is either infrastructure, named as such, or a finding (step 3).

Run the fast audit reading first, so the counted figures are fresh and not repeated here:

```
python3 -m tools.refactor.audit.run_audit . --output tools/refactor/audit-output --fast
```

What it already counts (a raw literal, a chain, a long file, a tangled condition) belongs to the audit. Name it here only where it hides a finding of the kinds below, and then name the finding, not the count.

## 2. Read file by file, then across files

Take the stories one at a time, and read every file each one runs through, in the order a request runs through them: the view, the command or query, its gates, the domain, the store. Read each line aloud in the head. For each file ask whether a newcomer could tell the story from the code alone, with no comment and no running of it. Then read across files: the same subject in the view, the handler, the tool and the table.

Every finding is one of four kinds:

- **Not a sentence.** A line or a name that does not say what it does: a subject never introduced (a call read off a call, an unnamed value), a name that says less or other than the thing is (`data`, `process`, `handle`, a boolean that is not a question, a list named for one), a verb that hides a side effect, a condition that does not state a fact about named things.
- **A skipped step.** The story jumps: a write with no gate before it, a step done by a side effect of another, a state the code reaches with no line that moves it there, an early return that leaves the reader not knowing what happened, a function whose parent does not read as its named steps, a domain idea used everywhere and named nowhere.
- **A contradiction.** Two parts disagree: one concept called two names, or two concepts sharing one; the same rule or limit stated twice with different values; a name that says one thing while its body does another; the view, the command, the tool and the table holding different ideas of the same subject; a document or `PROJECT.md` saying what the code does not do.
- **A missing story.** A story a user would expect and nothing delivers: a thing that can be made and never changed, ended or found; a status with no way into it or out of it; a list with no detail; a command a page offers and the connector does not, or the reverse; and the other way round, a view or command no story reaches.

Where a file is generated (it says so at its top, or the repository names its generator), a finding in it is a finding about the generator: name both, because it is true of every file the generator writes.

Hold the bar high. A finding is something a careful reader would stumble on, not a matter of taste: where a name is merely not the one you would have chosen, leave it. Where it is unclear whether something is a gap or a choice, say so in the finding rather than leaving it out or stating it as fact.

On a large repository read every story, and within a story every file on its path. If the session cannot hold all of it, read the stories in the order the person uses them most and say in the document which were read and which were not. A partial reading that says so is better than a full one that guessed.

## 3. Write it down

Write `tools/refactor/readability.md`:

- a line with the date, the commit read, and how many stories and files were read (and, where not all, which were left);
- the stories, one line each, as step 1 found them;
- the totals by kind;
- then one section per story, and a last section *Across the stories* for contradictions and missing stories that belong to no single one. Each finding is a row: the file and the line or symbol, the kind, what is wrong in plain words, and what the language suggests is missing (the name, the step, the story) — never the code that would fix it.

Beside it write `tools/refactor/readability.json`, which the code quality score reads as its Story element:

```json
{"readOn": "2026-12-16", "commit": "62295bcb", "linesRead": 1840,
 "stories": ["As the office administrator, I want ..."],
 "findings": [{"story": 1, "file": "api/People/DeleteStaffProfile.cs", "line": 21, "kind": "missingStory",
               "what": "Deleting a person deletes the keys they still hold.", "missing": "a hand-back before the delete"}]}
```

`linesRead` is the lines of every file read, counted (`wc -l`), not guessed; `kind` is one of `notASentence`, `skippedStep`, `contradiction`, `missingStory`. The element scores the findings against the thousand lines read and reaches 0% at five per thousand. It is never held by the gate, because a reading is a judgement and two readings of the same code can differ.

Write the findings in plain words a person who does not read code can follow. *`saveInvoice` also emails the client, so its name hides half of what it does* is a finding; *SRP violation in InvoiceService* is not.

## 4. Answer and leave it there

Tell the person, in four sentences: how many stories and files were read; the count of each kind of finding, with the one that matters most named; where the document is; and that working the findings is theirs to ask for (a refactor round, or a `fix/` branch for a real bug). When the question was narrower (*does the invoice flow read as a story?*), answer it from the same reading with the files and lines. No branch, no commit, no pull request, no README box, no plan, no baseline: the next code quality check puts the reading in the score and its findings at the top of the plan. If the session is logged against a task in Your Business Today, post the four sentences there, and attach the document where the person wants to read it.
