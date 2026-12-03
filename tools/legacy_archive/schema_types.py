"""The type schema.md gives each column of each table, read leniently: a heading names a table, and a Markdown
table row or a list item under it names a column and its type. A column it does not name is kept with no type."""
from __future__ import annotations

import re

heading = re.compile(r"^#+\s+(?:Table:?\s+)?`?([^`\s]+)`?\s*$", re.IGNORECASE)
table_row = re.compile(r"^\|\s*`?([^|`]+?)`?\s*\|\s*`?([^|`]*?)`?\s*\|")
list_item_with_colon = re.compile(r"^[-*]\s+`?([^`:(]+?)`?\s*:\s*`?(.*?)`?\s*$")
list_item_with_brackets = re.compile(r"^[-*]\s+`?([^`:(]+?)`?\s*\((.*)\)\s*$")
header_words = {"field", "column", "name", "columns", "fields"}


def table_column_of(line: str) -> tuple[str, str] | None:
    match = table_row.match(line)
    if match is None:
        return None
    name = match.group(1).strip()
    if name.lower() in header_words or set(name) <= set("-: "):
        return None
    return name, match.group(2).strip()


def column_of(line: str) -> tuple[str, str] | None:
    match = list_item_with_colon.match(line) or list_item_with_brackets.match(line)
    if match is None:
        return table_column_of(line)
    return match.group(1).strip(), match.group(2).strip()


def read_column_types(schema_text: str) -> dict:
    tables: dict = {}
    current = None
    for line in schema_text.splitlines():
        stripped = line.strip()
        named = heading.match(stripped)
        if named is not None:
            current = tables.setdefault(named.group(1), {})
            continue
        column = column_of(stripped) if current is not None else None
        if column is not None:
            current[column[0]] = column[1]
    return tables
