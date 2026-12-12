"""Finds the commands the site offers that the connector does not.

Where a repository has a connector — an MCP server, or the tools and actions a person's Claude calls — it
mirrors every other way into the service: whatever a page, a route or an endpoint can change, a tool can
change too, through the same command. Not measured until rules.json names the connector's files and one exists.
"""
from __future__ import annotations

from ..check_names import CheckName
from ..check_result import SKIPPED, checkResult
from ..inputs.connector_reach import readConnectorCoverage
from ..source_files import SourceFile

OFFENDER_LIMIT = 100
NO_CONNECTOR = "no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there"


def check(sourceFiles: list[SourceFile], rules: dict) -> dict:
    entryGlobs = rules.get("inputValidation", {}).get("entryPointGlobs", [])
    coverage = readConnectorCoverage(sourceFiles, entryGlobs, rules.get("connectorCoverage", {}))
    if coverage is None:
        return checkResult(CheckName.connectorCoverage, {SKIPPED: NO_CONNECTOR}, {"withoutConnector": []})
    missing = coverage["withoutConnector"]
    summary = {
        "connectorFiles": coverage["connectorFiles"],
        "siteCommands": coverage["siteCommands"],
        "commandsWithoutConnector": len(missing),
    }
    return checkResult(CheckName.connectorCoverage, summary, {"withoutConnector": missing[:OFFENDER_LIMIT]})
