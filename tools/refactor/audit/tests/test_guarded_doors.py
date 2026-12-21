"""A door is guarded by a check on what it writes, never by any validator that happens to be within its reach."""
from __future__ import annotations

import unittest

from ..inputs.doors import readDoors
from .fixtures import sourceFile

SCHEMA = {"client": {"id": None, "name": 120}, "note": {"id": None, "body": None}}
INPUT_RULES = {
    "entryPointGlobs": ["src/routes/**/+page.server.ts"],
    "writePatterns": [r"\.from\(\s*['\"](?P<table>\w+)['\"]\s*\)\s*\.insert\("],
    "validatorPatterns": [r"\bvalidate[A-Z]\w*\("],
}
CLIENT_DOOR = "import { %s } from '$lib/server/%s';\nawait supabase.from('clients').insert({ name });"
NOTE_DOOR = "import { validateCompanyNumber } from '$lib/server/companyNumber';\nawait supabase.from('notes').insert({ body });"
NAME_CHECK = "export function validateClientName(name: string) { return name.length > clientLimits.name ? 'too long' : null; }"
REFINED_NAME_CHECK = "const ClientForm = validateForm({\n\tname: text(120).refine((name) => name.length > 1, 'too short')\n});"
UNRELATED_CHECK = "export function validateCompanyNumber(number: string) { return /^\\d{8}$/.test(number) ? null : 'bad'; }"


def guardOf(door: str, *reached) -> bool:
    files = [sourceFile("src/routes/clients/+page.server.ts", door), *reached]
    return readDoors(files, INPUT_RULES, SCHEMA)[0]["isGuarded"]


class GuardedDoorsTest(unittest.TestCase):
    def test_a_check_naming_the_written_column_guards_the_door(self) -> None:
        door = CLIENT_DOOR % ("validateClientName", "clientName")
        self.assertTrue(guardOf(door, sourceFile("src/lib/server/clientName.ts", NAME_CHECK)))

    def test_a_keyed_check_refined_by_a_lambda_names_its_key(self) -> None:
        door = CLIENT_DOOR % ("ClientForm", "clientForm")
        self.assertTrue(guardOf(door, sourceFile("src/lib/server/clientForm.ts", REFINED_NAME_CHECK)))

    def test_a_check_on_some_other_value_leaves_the_door_unguarded(self) -> None:
        door = CLIENT_DOOR % ("validateCompanyNumber", "companyNumber")
        self.assertFalse(guardOf(door, sourceFile("src/lib/server/companyNumber.ts", UNRELATED_CHECK)))

    def test_a_table_with_no_limited_column_is_guarded_by_any_check(self) -> None:
        self.assertTrue(guardOf(NOTE_DOOR, sourceFile("src/lib/server/companyNumber.ts", UNRELATED_CHECK)))
