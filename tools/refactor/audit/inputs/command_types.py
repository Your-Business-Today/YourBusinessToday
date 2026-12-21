"""Which commands each side offers, where a command is a type a door takes from the container by its name.
A .NET portal declares each command as a type with a handler (`class X : ICommandHandler<Command, Result>`).
A site door takes that handler from dependency injection and a connector action names the type
(`CommandType: typeof(Command)`), so neither reaches the handler's file by an import. Here a command's home
is the file `commandTypePatterns` finds it declared in, and a side offers the command when one of its files
names the type: a door by `siteGlobs` (the input validation doors where none are given), the connector by
`connectorGlobs`. A handler is reached through a door, so `siteGlobs` names the doors and not the handlers;
a slice that holds its door and its handler in one file is a door. A door holding a match of `exemptDoorPatterns`
is one the connector can never be, such as a public link answered by its own secret rather than a signed-in person.
"""
from __future__ import annotations

import re
from dataclasses import dataclass
from ..source_files import SourceFile, matchesAny
from .commands import NAME

SHOWN_DOORS = 3
FIRST_LINE = 1


@dataclass(frozen=True)
class CommandType:
    name: str
    home: str
    line: int


def declarationsIn(sourceFile: SourceFile, patterns: list) -> list[CommandType]:
    return [CommandType(declared.group(1), sourceFile.relative, lineIndex + FIRST_LINE)
            for lineIndex, line in enumerate(sourceFile.lines) for pattern in patterns for declared in pattern.finditer(line)]


def declaredCommands(sourceFiles: list[SourceFile], patterns: list) -> list[CommandType]:
    found = {}
    for command in [command for sourceFile in sourceFiles for command in declarationsIn(sourceFile, patterns)]:
        found.setdefault(command.name, command)
    return sorted(found.values(), key=lambda command: command.name)


def namers(files: list[SourceFile], commandNames: set[str]) -> dict[str, list[str]]:
    namedBy: dict[str, list[str]] = {}
    for sourceFile in sorted(files, key=lambda sourceFile: sourceFile.relative):
        for name in commandNames & set(NAME.findall("\n".join(sourceFile.lines))):
            namedBy.setdefault(name, []).append(sourceFile.relative)
    return namedBy


def isExemptDoor(door: SourceFile, coverageRules: dict) -> bool:
    text = "\n".join(door.lines)
    return any(re.search(pattern, text) for pattern in coverageRules.get("exemptDoorPatterns", []))


@dataclass
class TypedSides:
    commands: list[CommandType]
    siteNamers: dict[str, list[str]]
    connectorNamers: dict[str, list[str]]
    connectorFiles: int

    def doorsOf(self, command: CommandType, namedBy: dict[str, list[str]]) -> list[str]:
        return namedBy.get(command.name, [])

    def gap(self, command: CommandType, doors: list[str]) -> dict:
        return {"file": command.home, "name": command.name, "line": command.line, "reachedFrom": doors[:SHOWN_DOORS]}

    def offeredBy(self, namedBy: dict[str, list[str]]) -> list[CommandType]:
        return [command for command in self.commands if self.doorsOf(command, namedBy)]

    def missingFrom(self, offeringNamers: dict, otherNamers: dict) -> list[dict]:
        return [self.gap(command, self.doorsOf(command, offeringNamers)) for command in self.offeredBy(offeringNamers)
                if not self.doorsOf(command, otherNamers)]


def readTypedSides(sourceFiles: list[SourceFile], entryGlobs: list[str], coverageRules: dict) -> TypedSides | None:
    connectorGlobs, exemptGlobs = coverageRules.get("connectorGlobs", []), coverageRules.get("exemptGlobs", [])
    siteGlobs = coverageRules.get("siteGlobs") or entryGlobs
    connectorFiles = [sourceFile for sourceFile in sourceFiles
                      if matchesAny(sourceFile.relative, connectorGlobs) and not matchesAny(sourceFile.relative, exemptGlobs)]
    if not connectorFiles:
        return None
    siteDoors = [sourceFile for sourceFile in sourceFiles if matchesAny(sourceFile.relative, siteGlobs)
                 and not matchesAny(sourceFile.relative, connectorGlobs + exemptGlobs) and not isExemptDoor(sourceFile, coverageRules)]
    patterns = [re.compile(pattern) for pattern in coverageRules["commandTypePatterns"]]
    commands = declaredCommands(sourceFiles, patterns)
    commandNames = {command.name for command in commands}
    return TypedSides(commands, namers(siteDoors, commandNames), namers(connectorFiles, commandNames), len(connectorFiles))
