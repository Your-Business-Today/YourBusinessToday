"""A command the connector offers and no page reaches is counted, whether the page shares the command or presses the action."""
from __future__ import annotations

import unittest

from ..check_result import SKIPPED
from ..checks import site_coverage
from ..score.element_keys import ElementKey
from ..worklist.sweep_steps import sweepSteps
from .fixtures import sourceFile

RULES = {
    "inputValidation": {"entryPointGlobs": ["src/routes/**/+page.server.ts", "src/lib/server/mcp/**/*.ts"]},
    "connectorCoverage": {
        "connectorGlobs": ["src/lib/server/mcp/**/*.ts"],
        "commandPatterns": [r"\.from\([^)]*\)\s*\.(?:insert|update|upsert|delete)\("],
        "exemptGlobs": ["**/*.test.ts"],
        "actionNamePatterns": [r"\bname:\s*'([a-z]+(?:_[a-z]+)+)'", r"\b[a-z]\w*Action\(\s*'([a-z]+(?:_[a-z]+)+)'"],
        "connectorOnlyGlobs": ["src/lib/server/agentRuns/**"],
    },
}
NOTE_COMMANDS = """
export async function keepNote(supabase, note) {
	await supabase.from(noteTable).insert(note);
}

export async function archiveNote(supabase, noteId) {
	await supabase.from(noteTable).update({ isArchived: true }).eq('id', noteId);
}

export async function pinNote(supabase, noteId) {
	await supabase.from(noteTable).update({ isPinned: true }).eq('id', noteId);
}
"""
NOTE_TOOLS = """
import { keepNote, archiveNote } from '$lib/server/notes/noteCommands';
import { pinNote } from '$lib/server/notes/noteCommands';
import { recordRun } from '$lib/server/agentRuns/recordRun';
export const noteActions = [
	{ name: 'keep_note', run: (caller, input) => keepNote(caller.supabase, input) },
	{ name: 'archive_note', run: (caller, input) => archiveNote(caller.supabase, input.noteId) },
	pinAction('pin_note'),
	{ name: 'record_agent_run', run: (caller, input) => recordRun(caller.supabase, input) }
];

function pinAction(name) {
	return { name, run: (caller, input) => pinNote(caller.supabase, input.noteId) };
}
"""
AGENT_RUNS = "export async function recordRun(supabase, run) { await supabase.from(runTable).insert(run); }"
PAGE_SHARING_THE_COMMAND = """
import { keepNote } from '$lib/server/notes/noteCommands';
export const actions = { keep: (event) => keepNote(event) };
"""
PAGE_PRESSING_BY_NAME = "export const actions = { pin: (event) => runAction(event, 'pin_note') };"
COMMANDS, TOOLS = "src/lib/server/notes/noteCommands.ts", "src/lib/server/mcp/actions/noteActions.ts"
PAGE, PRESSING_PAGE = "src/routes/notes/+page.server.ts", "src/routes/notes/[noteId]/+page.server.ts"


def repository(*pages) -> list:
    shared = [sourceFile(COMMANDS, NOTE_COMMANDS), sourceFile(TOOLS, NOTE_TOOLS)]
    return shared + [sourceFile("src/lib/server/agentRuns/recordRun.ts", AGENT_RUNS), *pages]


def measured(sourceFiles: list) -> dict:
    return site_coverage.check(sourceFiles, RULES)


def missingNames(result: dict) -> list[str]:
    return [command["name"] for command in result["offenders"]["withoutSite"]]


class SiteCoverageTest(unittest.TestCase):
    def test_a_command_only_the_connector_runs_is_counted(self) -> None:
        result = measured(repository(sourceFile(PAGE, PAGE_SHARING_THE_COMMAND)))
        self.assertEqual(result["summary"], {"connectorCommands": 3, "commandsWithoutSite": 2})
        self.assertEqual(missingNames(result), ["archiveNote", "pinNote"])
        self.assertEqual(result["offenders"]["withoutSite"][0]["reachedFrom"], [TOOLS])

    def test_a_page_that_presses_the_action_by_name_runs_its_command(self) -> None:
        pages = [sourceFile(PAGE, PAGE_SHARING_THE_COMMAND), sourceFile(PRESSING_PAGE, PAGE_PRESSING_BY_NAME)]
        self.assertEqual(missingNames(measured(repository(*pages))), ["archiveNote"])

    def test_what_only_a_persons_claude_does_is_not_the_sites_to_mirror(self) -> None:
        result = measured(repository(sourceFile(PAGE, PAGE_SHARING_THE_COMMAND)))
        self.assertNotIn("recordRun", missingNames(result))

    def test_a_repository_with_no_connector_is_not_measured(self) -> None:
        self.assertIn(SKIPPED, measured([sourceFile(COMMANDS, NOTE_COMMANDS)])["summary"])

    def test_each_missing_command_is_a_step_of_the_plan(self) -> None:
        result = measured(repository(sourceFile(PAGE, PAGE_SHARING_THE_COMMAND), sourceFile(PRESSING_PAGE, PAGE_PRESSING_BY_NAME)))
        key = ElementKey.commandsWithoutSite
        row = {"key": key, "label": key, "score": 0.0, "weight": 8, "offenders": 1, "isMeasured": True}
        audit = {"score": {"elements": [row]}, "details": {"siteCoverage": result}}
        titles = [step["title"] for step in sweepSteps(audit)]
        self.assertEqual(titles, [f"Give the site `archiveNote` in `{COMMANDS}`"])

