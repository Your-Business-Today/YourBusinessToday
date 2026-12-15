"""An export whose text files open with a byte order mark, as the portals write them, is read as if they did not."""
from __future__ import annotations

import tempfile
import unittest
from pathlib import Path

from export_manifest import read_manifest

marked = "utf-8-sig"
schema_text = "# The database schema\n\n## Jobs\n\n| Field | Type | May be empty | Key | Values |\n|---|---|---|---|---|\n| Id | int |  | yes |  |\n| Title | nvarchar(200) | yes |  |  |\n"


def marked_export(folder: Path) -> None:
    (folder / "tables").mkdir()
    (folder / "tables" / "Jobs.csv").write_text("Id,Title\r\n1,Survey\r\n", encoding=marked)
    (folder / "schema.md").write_text(schema_text, encoding=marked)


class ByteOrderMarkTest(unittest.TestCase):
    def test_the_first_column_is_named_without_the_mark_and_keeps_its_type(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            folder = Path(temporary)
            marked_export(folder)
            jobs = read_manifest(folder)["tables"][0]
        self.assertEqual(jobs["columns"], [{"name": "Id", "type": "int"}, {"name": "Title", "type": "nvarchar(200)"}])
        self.assertEqual(jobs["rowCount"], 1)


if __name__ == "__main__":
    unittest.main()
