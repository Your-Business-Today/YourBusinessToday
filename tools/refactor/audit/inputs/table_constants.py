"""The tables a write names, whether it names one outright or through a constant.

A repository may name a table once (`export const ModelsTable = 'models'`) and write through the constant
(`.from(ModelsTable).insert(...)`). A name a write gives that is no table the schema declares is read as a constant,
and the table it holds is the one written: the constant declared in the writing file first, else the one table
every declaration of that name agrees on.
"""
from __future__ import annotations

import re

from ..source_files import SourceFile
from .column_limits import tableKey

TABLE_CONSTANT = re.compile(
    r"\b(?:const|let|var)\s+(?:string\s+)?(?P<name>\w+)\s*(?::\s*\w+\s*)?=\s*['\"`](?P<value>\w+)['\"`]"
)


def constantsIn(sourceFile: SourceFile) -> dict[str, str]:
    text = "\n".join(sourceFile.lines)
    return {found.group("name"): found.group("value") for found in TABLE_CONSTANT.finditer(text)}


class WrittenTables:
    def __init__(self, sourceFiles: list[SourceFile], schema: dict) -> None:
        self.schema = schema
        self.constantsByFile = {sourceFile.relative: constantsIn(sourceFile) for sourceFile in sourceFiles}

    def tableNamed(self, name: str, sourceFile: SourceFile) -> str | None:
        table = tableKey(name)
        if table in self.schema:
            return table
        besideTheWrite = self.constantsByFile.get(sourceFile.relative, {}).get(name)
        if besideTheWrite is not None:
            return self.declaredTable(besideTheWrite)
        return self.agreedTable(name)

    def declaredTable(self, value: str) -> str | None:
        table = tableKey(value)
        return table if table in self.schema else None

    def agreedTable(self, name: str) -> str | None:
        values = {constants[name] for constants in self.constantsByFile.values() if name in constants}
        tables = {self.declaredTable(value) for value in values}
        return tables.pop() if len(tables) == 1 else None
