"""Reads the schema's files, and from them the tables it declares and the longest text each column accepts, from SQL and EF Core migrations."""
from __future__ import annotations

from pathlib import Path

from ..source_files import matchesAny
from .ef_schema import efTables
from .sql_schema import sqlTables

EXCLUDED_WHEN_UNSET = ["**/node_modules/**", "**/bin/**", "**/obj/**", "**/.svelte-kit/**"]


def tablesIn(text: str) -> dict[str, dict]:
    tables = efTables(text)
    for table, columns in sqlTables(text).items():
        tables.setdefault(table, {}).update(columns)
    return tables


def schemaTexts(repositoryRoot: Path, inputRules: dict) -> list[str]:
    excluded = inputRules.get("schemaExcludeGlobs", EXCLUDED_WHEN_UNSET)
    texts = []
    for pattern in inputRules.get("schemaGlobs", []):
        for path in sorted(repositoryRoot.glob(pattern)):
            relative = path.relative_to(repositoryRoot).as_posix()
            if path.is_file() and not matchesAny(relative, excluded):
                texts.append(path.read_text(encoding="utf-8", errors="replace"))
    return texts


def readSchema(texts: list[str]) -> dict[str, dict]:
    tables: dict[str, dict] = {}
    for text in texts:
        for table, columns in tablesIn(text).items():
            tables.setdefault(table, {}).update(columns)
    return tables
