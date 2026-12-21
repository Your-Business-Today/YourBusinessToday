"""A portal names its commands by type: a door takes the command's handler from DI and an action names `typeof(X)`."""
from __future__ import annotations

import unittest

from ..checks import connector_coverage, site_coverage
from .fixtures import sourceFile

RULES = {
    "inputValidation": {"entryPointGlobs": ["api/**/*Endpoint.cs", "api/**/*Handler.cs"]},
    "connectorCoverage": {
        "connectorGlobs": ["api/Features/Ai/Tools/**/*.cs"],
        "siteGlobs": ["api/**/*Endpoint.cs", "portal/**/*.razor.cs"],
        "commandTypePatterns": [r"class\s+\w+\s*:\s*ICommandHandler<\s*(\w+)\s*,"],
        "exemptGlobs": ["api/Features/Auth/**"],
        "exemptDoorPatterns": [r'Route = "public/'],
    },
}
HANDLER = "internal sealed class {name}Handler : ICommandHandler<{name}, Acknowledgement>\n{{\n}}\n"
ENDPOINT = "public sealed class {name}Endpoint\n{{\n    private readonly ICommandHandler<{name}, Acknowledgement> handler;\n}}\n"
SAVED_COMMAND = "SaveThing"
ACTION = 'private static AiAction {name}Action => new("do_it", "Area", "Does it.", typeof({name}), typeof(Acknowledgement));\n'


def command(name: str, folder: str = "api/Features/Things") -> list:
    return [sourceFile(f"{folder}/{name}Handler.cs", HANDLER.format(name=name)),
            sourceFile(f"{folder}/{name}Endpoint.cs", ENDPOINT.format(name=name))]


def action(name: str) -> object:
    return sourceFile(f"api/Features/Ai/Tools/Actions/{name}Actions.cs", ACTION.format(name=name))


def withoutConnector(sourceFiles: list) -> list:
    return connector_coverage.check(sourceFiles, RULES)["offenders"]["withoutConnector"]


class CommandTypeCoverageTest(unittest.TestCase):
    def test_a_door_command_no_action_names_is_counted(self) -> None:
        sourceFiles = command("ConnectStorage") + command(SAVED_COMMAND) + [action(SAVED_COMMAND)]
        result = connector_coverage.check(sourceFiles, RULES)
        self.assertEqual(result["summary"], {"connectorFiles": 1, "siteCommands": 2, "commandsWithoutConnector": 1})
        missing = result["offenders"]["withoutConnector"][0]
        expected = ("api/Features/Things/ConnectStorageHandler.cs", "ConnectStorage", 1, ["api/Features/Things/ConnectStorageEndpoint.cs"])
        self.assertEqual((missing["file"], missing["name"], missing["line"], missing["reachedFrom"]), expected)

    def test_an_action_naming_the_type_covers_the_command(self) -> None:
        self.assertEqual(withoutConnector(command(SAVED_COMMAND) + [action(SAVED_COMMAND)]), [])

    def test_the_handler_naming_its_own_command_is_not_a_door(self) -> None:
        handlerOnly = command(SAVED_COMMAND)[:1] + [action(SAVED_COMMAND)]
        self.assertEqual(connector_coverage.check(handlerOnly, RULES)["summary"]["siteCommands"], 0)

    def test_a_page_naming_the_command_is_a_door(self) -> None:
        page = sourceFile("portal/Pages/Things.razor.cs", "await api.SendAsync(new SaveThing(name));")
        sourceFiles = command(SAVED_COMMAND)[:1] + [page, action("Other")]
        self.assertEqual([gap["reachedFrom"] for gap in withoutConnector(sourceFiles)], [["portal/Pages/Things.razor.cs"]])

    def test_an_exempt_door_is_not_the_connectors_to_mirror(self) -> None:
        sourceFiles = command("Login", "api/Features/Auth") + [action("Other")]
        self.assertEqual(withoutConnector(sourceFiles), [])

    def test_a_command_only_an_action_names_has_no_page(self) -> None:
        sourceFiles = command(SAVED_COMMAND)[:1] + [action(SAVED_COMMAND)]
        result = site_coverage.check(sourceFiles, RULES)
        self.assertEqual(result["summary"], {"connectorCommands": 1, "commandsWithoutSite": 1})
        self.assertEqual(result["offenders"]["withoutSite"][0]["reachedFrom"], ["api/Features/Ai/Tools/Actions/SaveThingActions.cs"])

    def test_a_command_both_sides_name_is_mirrored_both_ways(self) -> None:
        sourceFiles = command(SAVED_COMMAND) + [action(SAVED_COMMAND)]
        self.assertEqual(site_coverage.check(sourceFiles, RULES)["summary"], {"connectorCommands": 1, "commandsWithoutSite": 0})

    def test_a_public_link_door_is_not_the_connectors_to_mirror(self) -> None:
        publicDoor = sourceFile("api/Features/Things/SignByLinkEndpoint.cs", 'ICommandHandler<SignByLink, Acknowledgement> handler; // Route = "public/sign"')
        sourceFiles = command("SignByLink")[:1] + [publicDoor, action("Other")]
        self.assertEqual(withoutConnector(sourceFiles), [])
