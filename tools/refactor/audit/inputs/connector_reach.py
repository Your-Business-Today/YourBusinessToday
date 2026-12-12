"""Which of the commands the site offers the connector offers too.

A repository with a connector — an MCP server, the tools and actions a person's Claude calls — has two ways
in: the site's own entry points and the connector's. Each side offers a command when a file it reaches holds
it and, for a named function, another file it reaches names it. A command the site offers and the connector
does not is one a person's Claude cannot run. A repository with no connector file has nothing to compare.
"""
from __future__ import annotations

import re

from ..source_files import SourceFile, matchesAny
from .commands import NAME, WHOLE_FILE, readCommands
from .reach import TYPE_NAMED_FILES, Reach

SHOWN_DOORS = 3


class Side:
    def __init__(self, doors: list[SourceFile], reach: Reach):
        self.files: dict[str, SourceFile] = {}
        self.doorsReaching: dict[str, list[str]] = {}
        self.namedIn: dict[str, set[str]] = {}
        for door in sorted(doors, key=lambda door: door.relative):
            for reached in reach.closure(door):
                self.files[reached.relative] = reached
                self.doorsReaching.setdefault(reached.relative, []).append(door.relative)
        for sourceFile in self.files.values():
            for name in set(NAME.findall("\n".join(sourceFile.lines))):
                self.namedIn.setdefault(name, set()).add(sourceFile.relative)

    def offers(self, command: dict) -> bool:
        if command["file"] not in self.files:
            return False
        if command["name"] == WHOLE_FILE:
            return True
        return bool(self.namedIn.get(command["name"], set()) - {command["file"]})


def siteCommands(site: Side, doorPaths: set[str], patterns: list) -> list[dict]:
    commands = []
    for relative in sorted(site.files):
        isOneCommand = relative in doorPaths or relative.endswith(TYPE_NAMED_FILES)
        commands += readCommands(site.files[relative], patterns, isOneCommand)
    return [command for command in commands if site.offers(command)]


def readConnectorCoverage(sourceFiles: list[SourceFile], entryGlobs: list[str], coverageRules: dict) -> dict | None:
    connectorGlobs, exemptGlobs = coverageRules.get("connectorGlobs", []), coverageRules.get("exemptGlobs", [])
    connectorFiles = [sourceFile for sourceFile in sourceFiles if matchesAny(sourceFile.relative, connectorGlobs)]
    if not connectorFiles:
        return None
    siteDoors = [sourceFile for sourceFile in sourceFiles
                 if matchesAny(sourceFile.relative, entryGlobs) and not matchesAny(sourceFile.relative, connectorGlobs + exemptGlobs)]
    patterns = [re.compile(pattern) for pattern in coverageRules.get("commandPatterns", [])]
    reach = Reach(sourceFiles)
    site, connector = Side(siteDoors, reach), Side(connectorFiles, reach)
    offered = siteCommands(site, {door.relative for door in siteDoors}, patterns)
    missing = [{**command, "reachedFrom": site.doorsReaching[command["file"]][:SHOWN_DOORS]}
               for command in offered if not connector.offers(command)]
    return {"connectorFiles": len(connectorFiles), "siteCommands": len(offered), "withoutConnector": missing}
