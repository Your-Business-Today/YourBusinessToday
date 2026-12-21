"""A command the site offers and no connector tool reaches is counted; a repository with no connector is not measured."""
from __future__ import annotations

import unittest

from ..check_result import SKIPPED
from ..checks import connector_coverage
from ..score.element_keys import ElementKey
from ..worklist.sweep_steps import sweepSteps
from .fixtures import sourceFile

RULES = {
    "inputValidation": {"entryPointGlobs": ["src/routes/**/+page.server.ts", "src/lib/server/mcp/**/*.ts"]},
    "connectorCoverage": {
        "connectorGlobs": ["src/lib/server/mcp/**/*.ts"],
        "commandPatterns": [r"\.from\([^)]*\)\s*\.(?:insert|update|upsert|delete)\("],
        "exemptGlobs": ["src/routes/sign-in/**"],
    },
}
PACKAGE_COMMANDS = """
export async function fillPackage(supabase, packageId, filling) {
	await supabase.from(packageTable).update(filling).eq('id', packageId);
}

export async function saveLines(supabase, packageId, lineItems) {
	await supabase.from(packageTable).update({ line_items: lineItems }).eq('id', packageId);
}

export async function readPackage(supabase, packageId) {
	return supabase.from(packageTable).select('*').eq('id', packageId);
}
"""
PACKAGE_PAGE = """
import { fillPackage, saveLines, readPackage } from '$lib/server/bidPackages/packageCommands';
export const actions = { fill: (event) => fillPackage(event), lines: (event) => saveLines(event) };
"""
PACKAGE_TOOL = """
import { fillPackage, readPackage } from '$lib/server/bidPackages/packageCommands';
export const fillPackageTool = { name: 'fill_package', run: fillPackage };
"""
SITE_ACTIONS = """
import { actions as packages } from '../../../routes/packages/+page.server';
export const siteActions = { fill_package: packages.fill, save_lines: packages.lines };
"""
PAGE_ACTION_TOOL = """
import { siteActions } from '../siteActions';
export const saveLinesTool = { name: 'save_lines', run: siteActions.save_lines };
"""
PAGE_THAT_WRITES = "export const actions = { save: ({ locals }) => locals.supabase.from('notes').insert({}) };"
COMMANDS, PAGE = "src/lib/server/bidPackages/packageCommands.ts", "src/routes/packages/+page.server.ts"
TOOL = "src/lib/server/mcp/tools/packageMcpTools.ts"


def site(*extraFiles) -> list:
    return [sourceFile(COMMANDS, PACKAGE_COMMANDS), sourceFile(PAGE, PACKAGE_PAGE), *extraFiles]


def measured(sourceFiles: list) -> dict:
    return connector_coverage.check(sourceFiles, RULES)


class ConnectorCoverageTest(unittest.TestCase):
    def test_a_command_only_the_page_runs_is_counted(self) -> None:
        result = measured(site(sourceFile(TOOL, PACKAGE_TOOL)))
        self.assertEqual(result["summary"], {"connectorFiles": 1, "siteCommands": 2, "commandsWithoutConnector": 1})
        missing = result["offenders"]["withoutConnector"][0]
        self.assertEqual((missing["file"], missing["name"], missing["reachedFrom"]), (COMMANDS, "saveLines", [PAGE]))

    def test_a_tool_that_runs_the_page_action_reaches_its_commands(self) -> None:
        siteActions = sourceFile("src/lib/server/mcp/siteActions.ts", SITE_ACTIONS)
        tool = sourceFile("src/lib/server/mcp/tools/lineTools.ts", PAGE_ACTION_TOOL)
        result = measured(site(sourceFile(TOOL, PACKAGE_TOOL), siteActions, tool))
        self.assertEqual(result["offenders"]["withoutConnector"], [])

    def test_a_write_in_the_page_itself_is_out_of_the_connectors_reach(self) -> None:
        notesPage = "src/routes/notes/+page.server.ts"
        result = measured(site(sourceFile(TOOL, PACKAGE_TOOL), sourceFile(notesPage, PAGE_THAT_WRITES)))
        self.assertIn((notesPage, ""), [(gap["file"], gap["name"]) for gap in result["offenders"]["withoutConnector"]])

    def test_an_exempt_door_is_not_the_connectors_to_mirror(self) -> None:
        signIn = sourceFile("src/routes/sign-in/+page.server.ts", PAGE_THAT_WRITES)
        result = measured(site(sourceFile(TOOL, PACKAGE_TOOL), signIn))
        self.assertEqual(result["summary"]["commandsWithoutConnector"], 1)

    def test_a_repository_with_no_connector_is_not_measured(self) -> None:
        self.assertIn(SKIPPED, measured(site())["summary"])

    def test_each_missing_command_is_a_step_of_the_plan(self) -> None:
        result = measured(site(sourceFile(TOOL, PACKAGE_TOOL)))
        key = ElementKey.commandsWithoutConnector
        row = {"key": key, "label": key, "score": 0.0, "weight": 8, "offenders": 1, "isMeasured": True}
        audit = {"score": {"elements": [row]}, "details": {"connectorCoverage": result}}
        titles = [step["title"] for step in sweepSteps(audit)]
        self.assertEqual(titles, [f"Give the connector `saveLines` in `{COMMANDS}`"])
