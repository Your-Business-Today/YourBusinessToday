"""The columns the database fills itself: those a `before insert` or `before update` trigger assigns with `new.<column> :=`.

A trigger's function that sets a column from something other than the value the write handed it (the signed-in
person, the time, another table) fills that column whatever the door sends, so no door writes it. An assignment
that reads the column's own new value (`new.reason := btrim(new.reason)`) only tidies what the door sent, and the
column stays the door's. A function written again later replaces what was read of it before.
"""
from __future__ import annotations

import re

from .column_limits import columnKey, tableKey

FUNCTION_START = r"create\s+(?:or\s+replace\s+)?function\s+(?P<name>[\w.\"]+)\s*\([^;]*?"
FUNCTION = re.compile(FUNCTION_START + r"\$(?P<tag>\w*)\$(?P<body>.*?)\$(?P=tag)\$", re.I | re.S)
TRIGGER_START = r"create\s+(?:or\s+replace\s+)?trigger\s+\w+\s+before\s+(?P<events>[\w\s,]+?)\s+on\s+(?P<table>[\w.\"]+)"
BEFORE_TRIGGER = re.compile(TRIGGER_START + r"[^;]*?execute\s+(?:function|procedure)\s+(?P<function>[\w.\"]+)\s*\(", re.I | re.S)
WRITE_EVENT = re.compile(r"\b(?:insert|update)\b", re.I)
ASSIGNMENT = re.compile(r"\bnew\.(?P<column>\w+)\s*:=\s*(?P<value>[^;]+);", re.I)
NAME_QUOTES = "\""


def functionKey(name: str) -> str:
    return name.split(".")[-1].strip(NAME_QUOTES).lower()


def isOwnValue(column: str, value: str) -> bool:
    return re.search(rf"\bnew\.{re.escape(column)}\b", value, re.I) is not None


def columnsFilledBy(body: str) -> set[str]:
    assignments = [(found.group("column"), found.group("value")) for found in ASSIGNMENT.finditer(body)]
    tidied = {columnKey(column) for column, value in assignments if isOwnValue(column, value)}
    return {columnKey(column) for column, value in assignments if not isOwnValue(column, value)} - tidied


def filledColumnsIn(text: str) -> dict[str, set[str]]:
    functions = {functionKey(found.group("name")): columnsFilledBy(found.group("body")) for found in FUNCTION.finditer(text)}
    filled: dict[str, set[str]] = {}
    for trigger in BEFORE_TRIGGER.finditer(text):
        events, tableName, function = trigger.group("events", "table", "function")
        if not WRITE_EVENT.search(events):
            continue
        table = tableKey(tableName.strip(NAME_QUOTES))
        filled.setdefault(table, set()).update(functions.get(functionKey(function), set()))
    return filled
