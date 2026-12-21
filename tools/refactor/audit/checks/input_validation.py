"""Finds the doors that write to the database without checking what they write against the columns.

Every entry point that writes — an API route, a server action, a command handler, an MCP tool or action
handler — has to check its input itself, because anything can call it without passing through a form. The
schema says what each column accepts, and which columns the database fills itself; a door with no validator
anywhere it reaches is unguarded, and a
validator that allows more than its column holds has drifted from the schema. Not measured until the
repository states a schema and has a door that writes to it.
"""
from __future__ import annotations

from pathlib import Path

from ..check_names import CheckName
from ..check_result import checkResult
from ..inputs.doors import readDoors
from ..inputs.filled_columns import filledColumnsIn
from ..inputs.schema_columns import readSchema, schemaTexts
from ..source_files import SourceFile

OFFENDER_LIMIT = 100


def check(repositoryRoot: Path, sourceFiles: list[SourceFile], rules: dict) -> dict:
    inputRules = rules.get("inputValidation", {})
    texts = schemaTexts(repositoryRoot, inputRules)
    schema = readSchema(texts)
    doors = readDoors(sourceFiles, inputRules, schema, filledColumnsIn("\n".join(texts))) if schema else []
    unguarded = [{"file": door["file"], "tables": door["tables"]} for door in doors if not door["isGuarded"]]
    looser = [limit for door in doors for limit in door["looserLimits"]]
    summary = {
        "schemaTables": len(schema),
        "limitedColumns": sum(1 for columns in schema.values() for limit in columns.values() if limit),
        "writeDoors": len(doors),
        "unvalidatedDoors": len(unguarded),
        "looserLimits": len(looser),
    }
    return checkResult(
        CheckName.inputValidation, summary, {"unvalidated": unguarded[:OFFENDER_LIMIT], "looserLimits": looser[:OFFENDER_LIMIT]}
    )
