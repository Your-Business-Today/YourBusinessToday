"""The two counts of connector coverage, read by command type: what the site offers that the connector does not,
and what the connector offers that the site does not. A command in a file `connectorOnlyGlobs` matches is the
connector's own, what only a person's Claude does, and is not the site's to mirror.
"""
from __future__ import annotations

from ..source_files import SourceFile, matchesAny
from .command_types import readTypedSides


def readTypedConnectorCoverage(sourceFiles: list[SourceFile], entryGlobs: list[str], coverageRules: dict) -> dict | None:
    sides = readTypedSides(sourceFiles, entryGlobs, coverageRules)
    if sides is None:
        return None
    missing = sides.missingFrom(sides.siteNamers, sides.connectorNamers)
    siteCommands = len(sides.offeredBy(sides.siteNamers))
    return {"connectorFiles": sides.connectorFiles, "siteCommands": siteCommands, "withoutConnector": missing}


def readTypedSiteCoverage(sourceFiles: list[SourceFile], entryGlobs: list[str], coverageRules: dict) -> dict | None:
    sides = readTypedSides(sourceFiles, entryGlobs, coverageRules)
    if sides is None:
        return None
    connectorOnlyGlobs = coverageRules.get("connectorOnlyGlobs", [])
    missing = [gap for gap in sides.missingFrom(sides.connectorNamers, sides.siteNamers) if not matchesAny(gap["file"], connectorOnlyGlobs)]
    return {"connectorCommands": len(sides.offeredBy(sides.connectorNamers)), "withoutSite": missing}
