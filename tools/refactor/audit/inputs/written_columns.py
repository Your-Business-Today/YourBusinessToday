"""The columns a write sets, as far as the write itself shows them.

A write that hands over an object literal (`.insert({ name, notes: body })`), names its columns
(`insert into clients (name, notes)`) or lists its assignments (`update clients set name = $1 where ...`) sets those
columns alone. Any other write (a variable, a list of rows, a spread, a key that is no column of the table) could
set every column, so it is read as setting them all.
"""
from __future__ import annotations

import re

from .bracketed import enclosedFrom, topLevelItems
from .column_limits import columnKey

OBJECT_ARGUMENT = re.compile(r"\s*\{")
COLUMN_LIST = re.compile(r"[\"`\]]?\s*\(")
INSERT_STATEMENT = re.compile(r"^insert\b", re.I)
SET_CLAUSE = re.compile(r"\bset$", re.I)
ASSIGNMENTS_END = re.compile(r"\bwhere\b|\breturning\b|\bfrom\b|;|`", re.I)
OBJECT_KEY = re.compile(r"^\s*[\"'`]?(?P<name>\w+)[\"'`]?\s*(?::|$)")
ASSIGNED_COLUMN = re.compile(r"^\s*[\"`\[]?(?P<name>\w+)[\"`\]]?\s*=")
LIST_COLUMN = re.compile(r"^\s*[\"`\[]?(?P<name>\w+)[\"`\]]?\s*$")


def namesIn(items: list[str], namePattern: re.Pattern) -> list[str | None]:
    written = [item for item in items if item.strip()]
    return [found.group("name") if (found := namePattern.match(item)) else None for item in written]


def bracketedNames(text: str, opening: re.Match, namePattern: re.Pattern) -> list[str | None] | None:
    held = enclosedFrom(text, opening.end() - 1)
    return None if held is None else namesIn(topLevelItems(held), namePattern)


def assignedNames(text: str, start: int) -> list[str | None]:
    following = text[start:]
    ending = ASSIGNMENTS_END.search(following)
    clause = following[:ending.start()] if ending else following
    return namesIn(topLevelItems(clause), ASSIGNED_COLUMN)


def namesSet(text: str, write: re.Match) -> list[str | None] | None:
    statement, start = write.group(0), write.end()
    if objectArgument := OBJECT_ARGUMENT.match(text, start):
        return bracketedNames(text, objectArgument, OBJECT_KEY)
    columnList = COLUMN_LIST.match(text, start)
    if columnList and INSERT_STATEMENT.match(statement):
        return bracketedNames(text, columnList, LIST_COLUMN)
    return assignedNames(text, start) if SET_CLAUSE.search(statement) else None


def columnsSet(text: str, write: re.Match, columns: dict) -> set[str]:
    names = namesSet(text, write)
    named = {columnKey(name) for name in names or [] if name}
    if names is None or None in names or not named <= set(columns):
        return set(columns)
    return named
