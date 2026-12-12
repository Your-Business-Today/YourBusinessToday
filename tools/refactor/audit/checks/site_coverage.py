"""Finds the commands the connector offers that the site does not.

The connector mirrors the site, and the site mirrors the connector: whatever a person's Claude can change
through a tool, the person can change on a page, through the same command. Not measured until rules.json names
the connector's files and one exists.
"""
from __future__ import annotations

from ..check_names import CheckName
from ..check_result import SKIPPED, checkResult
from ..inputs.site_reach import readSiteCoverage
from ..source_files import SourceFile
from .connector_coverage import NO_CONNECTOR, OFFENDER_LIMIT


def check(sourceFiles: list[SourceFile], rules: dict) -> dict:
    entryGlobs = rules.get("inputValidation", {}).get("entryPointGlobs", [])
    coverage = readSiteCoverage(sourceFiles, entryGlobs, rules.get("connectorCoverage", {}))
    if coverage is None:
        return checkResult(CheckName.siteCoverage, {SKIPPED: NO_CONNECTOR}, {"withoutSite": []})
    missing = coverage["withoutSite"]
    summary = {"connectorCommands": coverage["connectorCommands"], "commandsWithoutSite": len(missing)}
    return checkResult(CheckName.siteCoverage, summary, {"withoutSite": missing[:OFFENDER_LIMIT]})
