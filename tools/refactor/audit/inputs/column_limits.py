"""The names and the longest text the schema gives a table and a column, in the words the audit matches on.

The longest text is stated by the column's type (`varchar(120)`, EF Core's `maxLength: 120`) or by a Postgres check on
its length (`check (char_length(name) <= 120)`, `between 1 and 120`, `< 121`, or the same on the trimmed length,
`char_length(btrim(name)) between 1 and 120`); where both are stated the tighter holds. A check that the trimmed
length is above nothing (`char_length(btrim(name)) > 0`) refuses blanks and limits nothing.
"""
from __future__ import annotations

import re

from ..words import wordsOf

TEXT_LIMIT = re.compile(r"(?:char(?:acter)?(?:\s+varying)?|varchar|nvarchar|nchar)\s*\(\s*(\d+)\s*\)|\bmaxLength:\s*(\d+)", re.I)
CHECKED_LENGTH = re.compile(
    r"\b(?:char_length|character_length|length)\s*\(\s*(?:(?:b|l|r)?trim\s*\(\s*)?[\"`\[]?(?P<column>\w+)[\"`\]]?\s*\)?\s*\)\s*"
    r"(?:(?P<isStrict><(?!=))|<=|between\s+\d+\s+and)\s*(?P<limit>\d+)", re.I)
STRICT_LIMIT_MARGIN = 1
COLUMN_GROUP = "column"


def tableKey(name: str) -> str:
    key = "".join(wordsOf(name.split(".")[-1]))
    if key.endswith("ies"):
        return key[:-3] + "y"
    return key[:-1] if key.endswith("s") else key


def columnKey(name: str) -> str:
    return "".join(wordsOf(name))


def textLimit(definition: str) -> int | None:
    found = TEXT_LIMIT.search(definition)
    return int(found.group(1) or found.group(2)) if found else None


def tighterLimit(first: int | None, second: int | None) -> int | None:
    stated = [limit for limit in (first, second) if limit is not None]
    return min(stated) if stated else None


def checkedLimits(definition: str) -> dict[str, int]:
    limits: dict[str, int] = {}
    for found in CHECKED_LENGTH.finditer(definition):
        stated = int(found.group("limit"))
        limit = stated - STRICT_LIMIT_MARGIN if found.group("isStrict") else stated
        column = columnKey(found.group(COLUMN_GROUP))
        limits[column] = tighterLimit(limits.get(column), limit)
    return limits
