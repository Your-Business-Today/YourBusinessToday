"""Which of the commands the site offers the connector offers too.

A repository with a connector — an MCP server, the tools and actions a person's Claude calls — has two ways
in: the site's own entry points and the connector's. Each side offers a command when a file it reaches holds
it and, for a named function, another file it reaches names it. The site's reach stops at the connector's
files: a page that hands a press to the connector by name runs that one action, not everything the connector
can. A command the site offers and the connector does not is one a person's Claude cannot run. A repository
with no connector file has nothing to compare.
"""
from __future__ import annotations

import re
from dataclasses import dataclass

from ..source_files import SourceFile, matchesAny
from .command_type_coverage import readTypedConnectorCoverage
from .commands import NAME, WHOLE_FILE, readCommands
from .reach import TYPE_NAMED_FILES, Reach

SHOWN_DOORS = 3


class Side:
    def __init__(self, doors: list[SourceFile], reach: Reach, boundary: frozenset[str] = frozenset()):
        self.files: dict[str, SourceFile] = {}
        self.doorsReaching: dict[str, list[str]] = {}
        self.namedIn: dict[str, set[str]] = {}
        for door in sorted(doors, key=lambda door: door.relative):
            for reached in reach.closure(door, boundary):
                self.files[reached.relative] = reached
                self.doorsReaching.setdefault(reached.relative, []).append(door.relative)
        for sourceFile in self.files.values():
            self.name(set(NAME.findall("\n".join(sourceFile.lines))), sourceFile.relative)

    def name(self, names: set[str], namedBy: str) -> None:
        for name in names:
            self.namedIn.setdefault(name, set()).add(namedBy)

    def offers(self, command: dict) -> bool:
        if command["file"] not in self.files:
            return False
        if command["name"] == WHOLE_FILE:
            return True
        return bool(self.namedIn.get(command["name"], set()) - {command["file"]})

    def commands(self, doorPaths: set[str], patterns: list) -> list[dict]:
        found = []
        for relative in sorted(self.files):
            isOneCommand = relative in doorPaths or relative.endswith(TYPE_NAMED_FILES)
            found += readCommands(self.files[relative], patterns, isOneCommand)
        return [command for command in found if self.offers(command)]


@dataclass
class Doors:
    site: list[SourceFile]
    connector: list[SourceFile]
    patterns: list
    reach: Reach

    @property
    def connectorPaths(self) -> frozenset[str]:
        return frozenset(door.relative for door in self.connector)

    def importsOf(self, sourceFile: SourceFile) -> list[SourceFile]:
        return [self.reach.byPath[path] for path in self.reach.direct(sourceFile)]

    def importers(self, relative: str) -> list[str]:
        return [door.relative for door in self.connector if relative in self.reach.direct(door)]


def readDoors(sourceFiles: list[SourceFile], entryGlobs: list[str], coverageRules: dict) -> Doors | None:
    connectorGlobs, exemptGlobs = coverageRules.get("connectorGlobs", []), coverageRules.get("exemptGlobs", [])
    connectorFiles = [sourceFile for sourceFile in sourceFiles
                      if matchesAny(sourceFile.relative, connectorGlobs) and not matchesAny(sourceFile.relative, exemptGlobs)]
    if not connectorFiles:
        return None
    siteDoors = [sourceFile for sourceFile in sourceFiles
                 if matchesAny(sourceFile.relative, entryGlobs) and not matchesAny(sourceFile.relative, connectorGlobs + exemptGlobs)]
    patterns = [re.compile(pattern) for pattern in coverageRules.get("commandPatterns", [])]
    return Doors(siteDoors, connectorFiles, patterns, Reach(sourceFiles))


def withDoorsShown(command: dict, side: Side) -> dict:
    return {**command, "reachedFrom": side.doorsReaching[command["file"]][:SHOWN_DOORS]}


def readConnectorCoverage(sourceFiles: list[SourceFile], entryGlobs: list[str], coverageRules: dict) -> dict | None:
    if coverageRules.get("commandTypePatterns"):
        return readTypedConnectorCoverage(sourceFiles, entryGlobs, coverageRules)
    doors = readDoors(sourceFiles, entryGlobs, coverageRules)
    if doors is None:
        return None
    site = Side(doors.site, doors.reach, doors.connectorPaths)
    connector = Side(doors.connector, doors.reach)
    offered = site.commands({door.relative for door in doors.site}, doors.patterns)
    missing = [withDoorsShown(command, site) for command in offered if not connector.offers(command)]
    return {"connectorFiles": len(doors.connector), "siteCommands": len(offered), "withoutConnector": missing}
