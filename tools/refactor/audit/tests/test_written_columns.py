"""A door is judged on the limited columns its writes set, leaving out the ones the database fills itself."""
from __future__ import annotations

import unittest

from ..inputs.doors import readDoors
from ..inputs.filled_columns import filledColumnsIn
from .fixtures import sourceFile

SCHEMA = {"receipt": {"id": None, "signerid": None, "signername": 200, "periodday": None},
          "project": {"id": None, "title": 200, "structureid": None}}
INPUT_RULES = {
    "entryPointGlobs": ["src/routes/**/+page.server.ts"],
    "writePatterns": [r"\.from\(\s*['\"](?P<table>\w+)['\"]\s*\)\s*\.(?:insert|update|upsert)\(",
                      r"insert\s+into\s+(?:\w+\.)?[\"`\[]?(?P<table>\w+)",
                      r"\bupdate\s+(?:\w+\.)?[\"`\[]?(?P<table>\w+)[\"`\]]?\s+set\b"],
    "validatorPatterns": [r"\bz\.object\("],
}
ID_CHECK = "const Form = z.object({ signer_id: id });"
SIGNER_TRIGGER = """
create or replace function public.receipt_in_order() returns trigger language plpgsql as $$
begin
	new.signer_name := public.signing_person_name(auth.uid());
	return new;
end $$;
create trigger receipts_in_order before insert or update on public.receipts
	for each row execute function public.receipt_in_order();
"""
TIDYING_TRIGGER = SIGNER_TRIGGER.replace("public.signing_person_name(auth.uid())", "btrim(new.signer_name)")
AFTER_TRIGGER = SIGNER_TRIGGER.replace("before insert or update", "after insert or update")
GUARDED_CASES = [
    ("a column a before trigger fills", "await supabase.from('receipts').insert(form);", SIGNER_TRIGGER, True),
    ("a column the trigger only tidies", "await supabase.from('receipts').insert(form);", TIDYING_TRIGGER, False),
    ("a column an after trigger sets", "await supabase.from('receipts').insert(form);", AFTER_TRIGGER, False),
    ("an update that sets another column", "await supabase.from('projects').update({ structure_id }).eq('id', id);", "", True),
    ("an object literal naming the limited column", "await supabase.from('projects').update({ title, structure_id });", "", False),
    ("an object literal with a spread", "await supabase.from('projects').update({ ...form, structure_id });", "", False),
    ("an object literal with a key no column holds", "await supabase.from('projects').update({ data: form });", "", False),
    ("an insert naming its columns", "await sql`insert into projects (structure_id) values (${id})`;", "", True),
    ("an insert naming the limited column", "await sql`insert into projects (title) values (${title})`;", "", False),
    ("an update assigning another column", "await sql`update projects set structure_id = ${id} where id = ${id}`;", "", True),
    ("an update assigning the limited column", "await sql`update projects set title = ${title} where id = ${id}`;", "", False),
]


def guardOf(write: str, migration: str) -> bool:
    door = sourceFile("src/routes/receipts/+page.server.ts", f"import {{ Form }} from '$lib/server/receiptForm';\n{write}")
    files = [door, sourceFile("src/lib/server/receiptForm.ts", ID_CHECK)]
    return readDoors(files, INPUT_RULES, SCHEMA, filledColumnsIn(migration))[0]["isGuarded"]


class WrittenColumnsTest(unittest.TestCase):
    def test_a_door_is_guarded_when_no_limited_column_it_sets_goes_unchecked(self) -> None:
        readings = {case: guardOf(write, migration) for case, write, migration, _ in GUARDED_CASES}
        self.assertEqual(readings, {case: isGuarded for case, _, _, isGuarded in GUARDED_CASES})
