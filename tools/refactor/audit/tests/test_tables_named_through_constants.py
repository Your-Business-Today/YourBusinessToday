"""A write that names its table through a constant (`.from(ModelsTable)`) is a write to the table the constant holds."""
from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

from ..inputs.doors import readDoors
from .fixtures import sourceFile

PRESETS = Path(__file__).resolve().parents[2] / "presets"
SCHEMA = {"model": {"id": None, "title": 120}}
QUOTED_ONLY = r"\.from\(\s*['\"`](?P<table>\w+)['\"`]\s*\)\s*\.(?:insert|update|upsert)\("
INPUT_RULES = {
    "entryPointGlobs": ["src/routes/**/+page.server.ts"],
    "writePatterns": [r"\.from\(\s*['\"`]?(?P<table>\w+)['\"`]?\s*\)\s*\.(?:insert|update|upsert)\("],
    "validatorPatterns": [r"\bz\.object\("],
}
DOOR = "src/routes/models/+page.server.ts"
WRITE_THROUGH_CONSTANT = "import { ModelsTable } from '$lib/server/models';\nawait supabase.from(ModelsTable)\n\t.insert({ title });"
MODELS_CONSTANT = "export const ModelsTable = 'models';"
OTHER_CONSTANT = "export const ModelsTable = 'model_drafts';"


def tablesWritten(rules: dict, *files) -> list[list[str]]:
    return [door["tables"] for door in readDoors(list(files), rules, SCHEMA)]


def presetWritePatterns(stack: str) -> list[str]:
    preset = json.loads((PRESETS / f"{stack}.json").read_text(encoding="utf-8"))
    return preset["inputValidation"]["writePatterns"]


class TablesNamedThroughConstantsTest(unittest.TestCase):
    def test_a_constant_declared_in_another_file_names_the_table(self) -> None:
        files = [sourceFile(DOOR, WRITE_THROUGH_CONSTANT), sourceFile("src/lib/server/models.ts", MODELS_CONSTANT)]
        self.assertEqual(tablesWritten(INPUT_RULES, *files), [["model"]])

    def test_a_constant_declared_beside_the_write_names_the_table(self) -> None:
        door = sourceFile(DOOR, "const ModelsTable = 'models';\nawait supabase.from(ModelsTable).update({ title });")
        self.assertEqual(tablesWritten(INPUT_RULES, door), [["model"]])

    def test_a_csharp_constant_names_the_table(self) -> None:
        door = sourceFile(DOOR, "private const string ModelsTable = \"models\";\nawait db.from(ModelsTable).insert({ title });")
        self.assertEqual(tablesWritten(INPUT_RULES, door), [["model"]])

    def test_a_constant_holding_no_table_writes_nothing(self) -> None:
        files = [sourceFile(DOOR, WRITE_THROUGH_CONSTANT), sourceFile("src/lib/server/models.ts", OTHER_CONSTANT)]
        self.assertEqual(tablesWritten(INPUT_RULES, *files), [])

    def test_every_preset_reads_a_table_named_through_a_constant(self) -> None:
        for stack in ("sveltekit", "generic"):
            with self.subTest(stack=stack):
                patterns = [re.compile(pattern, re.I) for pattern in presetWritePatterns(stack)]
                self.assertTrue(any(pattern.search(WRITE_THROUGH_CONSTANT) for pattern in patterns))

    def test_the_presets_still_read_a_quoted_table(self) -> None:
        quoted = "await supabase.from('models').insert({ title });"
        self.assertTrue(re.search(QUOTED_ONLY, quoted))
        for stack in ("sveltekit", "generic"):
            with self.subTest(stack=stack):
                self.assertTrue(any(re.search(pattern, quoted, re.I) for pattern in presetWritePatterns(stack)))

