"""Run with: python3 -m unittest discover -s tools/legacy_archive"""
from __future__ import annotations

import json
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

from export_manifest import manifest_counts, read_manifest
from schema_types import read_column_types
from sending import send_pieces

schema_text = """# Export schema

## Jobs
| Field | Type |
|---|---|
| Id | int |
| Title | nvarchar(200) |

## `Clients`
- `Id` (int)
- Name: nvarchar(120)
"""


def made_up_export(folder: Path) -> None:
    (folder / "tables").mkdir()
    (folder / "tables" / "Jobs.csv").write_text('Id,Title\n1,"Fire doors,\nblock A"\n2,Survey\n3,Handover\n', encoding="utf-8")
    (folder / "tables" / "Clients.csv").write_text("Id,Name\n1,Harbour\n2,Quay\n", encoding="utf-8")
    for container, path in (("documents", "jobs/1947/survey.pdf"), ("documents", "jobs/1947/photo.jpg"), ("chat-images", "site.png")):
        stored = folder / "files" / container / path
        stored.parent.mkdir(parents=True, exist_ok=True)
        stored.write_bytes(b"x" * 10)
    (folder / "database.bacpac").write_bytes(b"bacpac")
    (folder / "schema.md").write_text(schema_text, encoding="utf-8")
    (folder / "README.md").write_text("Export 42\n", encoding="utf-8")


class ManifestTest(unittest.TestCase):
    def test_reads_two_tables_three_files_and_the_sql_files(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            folder = Path(temporary)
            made_up_export(folder)
            manifest = read_manifest(folder)
        self.assertEqual([table["name"] for table in manifest["tables"]], ["Clients", "Jobs"])
        self.assertEqual([table["rowCount"] for table in manifest["tables"]], [2, 3])
        self.assertEqual(manifest["tables"][1]["columns"], [{"name": "Id", "type": "int"}, {"name": "Title", "type": "nvarchar(200)"}])
        self.assertEqual(len(manifest["files"]), 3)
        self.assertIn(("documents", "jobs/1947/survey.pdf"), [(stored["container"], stored["path"]) for stored in manifest["files"]])
        self.assertEqual([sql_file["name"] for sql_file in manifest["sqlFiles"]], ["database.bacpac", "schema.md", "README.md"])
        self.assertEqual(len(manifest["sqlFiles"][0]["sha256"]), 64)
        self.assertIn("2 tables (5 rows), 3 files", manifest_counts(manifest))

    def test_reads_types_from_lists_as_well_as_tables(self) -> None:
        types = read_column_types(schema_text)
        self.assertEqual(types["Clients"], {"Id": "int", "Name": "nvarchar(120)"})


class FileStore(BaseHTTPRequestHandler):
    kept: dict = {}
    sending_list: dict = {}

    def do_GET(self) -> None:
        self.answer(200, json.dumps(FileStore.sending_list).encode())

    def do_PUT(self) -> None:
        body = self.rfile.read(int(self.headers["content-length"]))
        if self.path in FileStore.kept:
            self.answer(400, b'{"error":"Duplicate","message":"The resource already exists"}')
            return
        FileStore.kept[self.path] = body
        self.answer(200, b"{}")

    def answer(self, status: int, body: bytes) -> None:
        self.send_response(status)
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *arguments) -> None:
        pass


class SendingTest(unittest.TestCase):
    def test_sends_each_piece_once_and_carries_on_after_a_stop(self) -> None:
        server = HTTPServer(("127.0.0.1", 0), FileStore)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        address = f"http://127.0.0.1:{server.server_port}"
        with tempfile.TemporaryDirectory() as temporary:
            folder = Path(temporary)
            made_up_export(folder)
            manifest = read_manifest(folder)
            paths = [f"tables/{table['name']}.csv" for table in manifest["tables"]] + ["database.bacpac"]
            sizes = [table["byteCount"] for table in manifest["tables"]] + [6]
            pieces = [{"exportPath": path, "byteCount": size, "sha256": "", "uploadUrl": f"{address}/{index}"} for index, (path, size) in enumerate(zip(paths, sizes))]
            FileStore.sending_list = {"pieces": pieces}
            first = send_pieces(folder, f"{address}/list")
            again = send_pieces(folder, f"{address}/list")
        server.shutdown()
        self.assertEqual((first.sent, first.already_there), (3, 0))
        self.assertEqual((again.sent, again.already_there), (0, 3))
        self.assertTrue(again.is_clean())


if __name__ == "__main__":
    unittest.main()
