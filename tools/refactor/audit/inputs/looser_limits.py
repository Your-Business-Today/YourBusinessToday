"""The looser limits: a validator that names a column of the table it speaks for and allows it more characters than
that column holds, so the check and the schema have drifted.

The table a validator speaks for is the one its own declaration names (subjects.py), never another table the door
happens to reach, so a column name shared between tables — description, name, title — is compared with its own
table's column, and the reading is the same on every run. A line that keys an object, declares a property or names a
member in a lambda names that column alone, the key first where a keyed check refines with a lambda; any other line names every identifier on it.
"""
from __future__ import annotations

import re

from ..source_files import SourceFile
from .column_limits import columnKey
from .subjects import Subjects

LIMIT_IN_VALIDATOR = re.compile(r"(?:\bmax|maxLength|MaxLength|MaximumLength|StringLength|Length)\s*(?:\(\s*|[:=]\s*)(?:\d+\s*,\s*)?(\d+)")
NAME = re.compile(r"[A-Za-z_]\w*")
COLUMN_DECLARED = [re.compile(r"^\s*[\"']?(\w+)[\"']?\s*:"), re.compile(r"\b(\w+)\s*\{\s*get\b"),
                   re.compile(r"=>\s*\w+\.(\w+)")]


def columnsNamed(line: str) -> set[str]:
    declared = next((found for pattern in COLUMN_DECLARED if (found := pattern.search(line))), None)
    if declared:
        return {columnKey(declared.group(1))}
    return {columnKey(name) for name in NAME.findall(line)}


def limitedColumnsNamed(line: str, columns: dict) -> list[str]:
    return sorted(column for column in columnsNamed(line) if columns.get(column))


def looserLimitsIn(validator: SourceFile, tableByLine: list[str | None], written: set[str], schema: dict) -> list[dict]:
    found = []
    for number, (line, table) in enumerate(zip(validator.lines, tableByLine), start=1):
        if table not in written:
            continue
        allowed = LIMIT_IN_VALIDATOR.search(line)
        if not allowed:
            continue
        allowedLength = int(allowed.group(1))
        columns = schema[table]
        found += [{"file": validator.relative, "line": number, "table": table, "column": column,
                   "columnLimit": columns[column], "validatorLimit": allowedLength}
                  for column in limitedColumnsNamed(line, columns) if allowedLength > columns[column]]
    return found


def looserLimits(validators: list[SourceFile], written: set[str], schema: dict, subjects: Subjects) -> list[dict]:
    ordered = sorted(validators, key=lambda validator: validator.relative)
    return [finding for validator in ordered
            for finding in looserLimitsIn(validator, subjects.tableByLine(validator), written, schema)]
