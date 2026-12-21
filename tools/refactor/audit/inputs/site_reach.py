"""Which of the commands the connector offers the site offers too: the same comparison, the other way round.

A person working on the site and a person's Claude working through the connector are two equal ways into the
same service, so a command the connector runs and no page, route or endpoint reaches is one the person can only
ask their Claude for. The site reaches a command through its own imports, stopping at the connector's files, or
by naming a connector action that its pages run as it is, the way a press hands its form to the action the
person's Claude calls: an action is declared where `actionNamePatterns` matches, and a site file that holds its
name in quotes runs it, and with it every command its declaration names, or names through the connector's
own builder of such actions. A command in a file
`connectorOnlyGlobs` matches is the connector's own, what only a person's Claude does, and is not the site's
to mirror.
"""
from __future__ import annotations

import re

from ..declarations import declaredFunctions
from ..source_files import SourceFile, matchesAny
from .command_type_coverage import readTypedSiteCoverage
from .commands import NAME
from .connector_reach import SHOWN_DOORS, Doors, Side, readDoors, withDoorsShown

QUOTED_NAME = re.compile(r"['\"`]([A-Za-z_][\w.-]*)['\"`]")
BUILDER_DEPTH = 1


def withBuildersBeside(connectorFile: SourceFile, names: set[str]) -> set[str]:
    builders = [function for function in declaredFunctions(connectorFile) if function.name in names]
    bodies = ["\n".join(connectorFile.lines[builder.line:builder.line + builder.lines - 1]) for builder in builders]
    return names | {name for body in bodies for name in NAME.findall(body)}


def declaredActions(connectorFile: SourceFile, patterns: list) -> list[tuple[str, set[str]]]:
    text = "\n".join(connectorFile.lines)
    starts = sorted((found.start(), found.group(1)) for pattern in patterns for found in pattern.finditer(text))
    ends = [start for start, _ in starts[1:]] + [len(text)]
    spans = [(name, set(NAME.findall(text[start:end]))) for (start, name), end in zip(starts, ends)]
    return [(name, withBuildersBeside(connectorFile, names)) for name, names in spans]


def quotedOnTheSite(site: Side) -> set[str]:
    return {name for sourceFile in site.files.values() for line in sourceFile.lines for name in QUOTED_NAME.findall(line)}


def textNames(sourceFile: SourceFile) -> set[str]:
    return set(NAME.findall("\n".join(sourceFile.lines)))


def modulesNamed(doors: Doors, connectorFile: SourceFile, names: set[str], depth: int = BUILDER_DEPTH) -> list[SourceFile]:
    imported = doors.importsOf(connectorFile)
    named = [module for module in imported if names & {function.name for function in declaredFunctions(module)}]
    modules = [module for module in named if module.relative not in doors.connectorPaths]
    if depth == 0:
        return modules
    builders = [module for module in named if module.relative in doors.connectorPaths]
    return modules + [found for builder in builders for found in modulesNamed(doors, builder, textNames(builder), depth - 1)]


def siteWithPresses(doors: Doors, actionPatterns: list) -> Side:
    ownSite = Side(doors.site, doors.reach, doors.connectorPaths)
    quoted = quotedOnTheSite(ownSite)
    pressed = [(connectorFile, name, names) for connectorFile in doors.connector
               for name, names in declaredActions(connectorFile, actionPatterns) if name in quoted]
    pressedModules = [module for connectorFile, _, names in pressed for module in modulesNamed(doors, connectorFile, names)]
    site = Side(doors.site + pressedModules, doors.reach, doors.connectorPaths)
    for connectorFile, name, names in pressed:
        site.name(names, f"{connectorFile.relative}#{name}")
    return site


def withToolsShown(command: dict, doors: Doors, connector: Side) -> dict:
    importers = doors.importers(command["file"])
    if not importers:
        return withDoorsShown(command, connector)
    return {**command, "reachedFrom": importers[:SHOWN_DOORS]}


def readSiteCoverage(sourceFiles: list[SourceFile], entryGlobs: list[str], coverageRules: dict) -> dict | None:
    if coverageRules.get("commandTypePatterns"):
        return readTypedSiteCoverage(sourceFiles, entryGlobs, coverageRules)
    doors = readDoors(sourceFiles, entryGlobs, coverageRules)
    if doors is None:
        return None
    actionPatterns = [re.compile(pattern) for pattern in coverageRules.get("actionNamePatterns", [])]
    connectorOnlyGlobs = coverageRules.get("connectorOnlyGlobs", [])
    connector = Side(doors.connector, doors.reach)
    offered = [command for command in connector.commands(set(doors.connectorPaths), doors.patterns)
               if not matchesAny(command["file"], connectorOnlyGlobs)]
    site = siteWithPresses(doors, actionPatterns)
    missing = [withToolsShown(command, doors, connector) for command in offered if not site.offers(command)]
    return {"connectorCommands": len(offered), "withoutSite": missing}
