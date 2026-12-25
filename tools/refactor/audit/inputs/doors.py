"""The doors into the data: each entry point, the tables it writes through everything it reaches, and its checks.

A door writes a table when it, or a file it reaches, matches a write pattern naming a table the schema declares,
outright or through a constant (table_constants.py), and it writes the columns that write sets (written_columns.py) other than those the database fills itself
(filled_columns.py). It is guarded when a validator it reaches checks what it writes: a validator line names a
limited column the door writes, or, where it writes no limited column, any validator stands. A validator that
checks only some other value — a company number beside a door that writes a client's name — guards nothing. A
validator that allows a column more than it holds is a looser limit (looser_limits.py).
"""
from __future__ import annotations

import re

from ..source_files import SourceFile, matchesAny
from .looser_limits import columnsNamed, looserLimits
from .reach import Reach
from .subjects import Subjects
from .table_constants import WrittenTables
from .written_columns import columnsSet


def columnsWritten(sourceFile: SourceFile, writePatterns: list, tables: WrittenTables, filledColumns: dict) -> dict[str, set[str]]:
    text = "\n".join(sourceFile.lines)
    written: dict[str, set[str]] = {}
    for write in (found for pattern in writePatterns for found in pattern.finditer(text)):
        table = tables.tableNamed(write.group("table"), sourceFile)
        if table is not None:
            columns = columnsSet(text, write, tables.schema[table]) - filledColumns.get(table, set())
            written.setdefault(table, set()).update(columns)
    return written


def isValidator(sourceFile: SourceFile, validatorPatterns: list) -> bool:
    return any(pattern.search(line) for line in sourceFile.lines for pattern in validatorPatterns)


def limitedColumnsWritten(written: dict[str, set[str]], schema: dict) -> set[str]:
    return {column for table, columns in written.items() for column in columns if schema[table].get(column)}


def checksWhatItWrites(validators: list[SourceFile], limited: set[str]) -> bool:
    if not limited:
        return bool(validators)
    return any(columnsNamed(line) & limited for validator in validators for line in validator.lines)


def readDoor(door: SourceFile, reach: Reach, subjects: Subjects, patterns: dict, tables: WrittenTables, filledColumns: dict) -> dict | None:
    schema = tables.schema
    written: dict[str, set[str]] = {}
    for sourceFile in reach.closure(door):
        for table, columns in columnsWritten(sourceFile, patterns["write"], tables, filledColumns).items():
            written.setdefault(table, set()).update(columns)
    if not written:
        return None
    tables = set(written)
    validators = [sourceFile for sourceFile in reach.closure(door) if isValidator(sourceFile, patterns["validator"])]
    isGuarded = checksWhatItWrites(validators, limitedColumnsWritten(written, schema))
    return {"file": door.relative, "tables": sorted(tables), "isGuarded": isGuarded,
            "looserLimits": looserLimits(validators, tables, schema, subjects)}


def readDoors(sourceFiles: list[SourceFile], inputRules: dict, schema: dict, filledColumns: dict | None = None) -> list[dict]:
    patterns = {"write": [re.compile(pattern, re.I) for pattern in inputRules.get("writePatterns", [])],
                "validator": [re.compile(pattern) for pattern in inputRules.get("validatorPatterns", [])]}
    entryGlobs, exemptGlobs = inputRules.get("entryPointGlobs", []), inputRules.get("exemptGlobs", [])
    reach, subjects, tables = Reach(sourceFiles), Subjects(sourceFiles, schema), WrittenTables(sourceFiles, schema)
    doors = [sourceFile for sourceFile in sourceFiles if matchesAny(sourceFile.relative, entryGlobs) and not matchesAny(sourceFile.relative, exemptGlobs)]
    readings = [readDoor(door, reach, subjects, patterns, tables, filledColumns or {}) for door in doors]
    return [reading for reading in readings if reading]
