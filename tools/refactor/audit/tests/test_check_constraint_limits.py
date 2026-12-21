"""A Postgres check constraint on a column's length is that column's limit, however the migration writes it."""
from __future__ import annotations

import unittest

from ..inputs.schema_columns import tablesIn

NAME_LIMIT = 120
CONSTRAINT_ADDED_LATER = (
    "create table clients (id uuid, name text);\n"
    "alter table clients add constraint clients_name_length check (char_length(name) <= 120);"
)
CASES = [
    ("an inline check with at most", "create table clients (id uuid primary key, name text not null check (char_length(name) <= 120));"),
    ("an inline check with between", "create table clients (id uuid, name text check (char_length(name) between 1 and 120));"),
    ("a strict less-than", "create table clients (id uuid, name text check (char_length(name) < 121));"),
    ("a plain length", "create table clients (id uuid, name text check (length(name) <= 120));"),
    ("a named table constraint", "create table clients (id uuid, name text, constraint clients_name_length check (char_length(name) <= 120));"),
    ("an unnamed table constraint", "create table clients (id uuid, name text, check (char_length(name) between 1 and 120));"),
    ("a constraint added later", CONSTRAINT_ADDED_LATER),
    ("a check tighter than its type", "create table clients (id uuid, name varchar(500) check (char_length(name) <= 120));"),
    ("a check on the trimmed length", "create table clients (id uuid, name text check (char_length(btrim(name)) between 1 and 120));"),
    ("a check beside other conditions", "create table clients (id uuid, name text check (char_length(name) between 1 and 120 and name !~ '[\\n]'));"),
]
TRIMMED_ONLY = "create table clients (id uuid, name text check (char_length(btrim(name)) > 0));"


def nameLimit(migration: str) -> int | None:
    return tablesIn(migration)["client"]["name"]


class CheckConstraintLimitsTest(unittest.TestCase):
    def test_every_way_of_writing_a_length_check_reads_as_the_limit(self) -> None:
        readings = {case: nameLimit(migration) for case, migration in CASES}
        self.assertEqual(readings, {case: NAME_LIMIT for case, _ in CASES})

    def test_a_check_that_only_refuses_blanks_sets_no_limit(self) -> None:
        self.assertIsNone(nameLimit(TRIMMED_ONLY))
