"""A piece the store fails to take the first time is sent again within the same run."""
from __future__ import annotations

import json
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

from sending import send_pieces


class FalteringStore(BaseHTTPRequestHandler):
    put_count = 0
    sending_list: dict = {}

    def do_GET(self) -> None:
        self.answer(200, json.dumps(FalteringStore.sending_list).encode())

    def do_PUT(self) -> None:
        self.rfile.read(int(self.headers["content-length"]))
        FalteringStore.put_count += 1
        is_first_put = FalteringStore.put_count == 1
        self.answer(502 if is_first_put else 200, b"{}")

    def answer(self, status: int, body: bytes) -> None:
        self.send_response(status)
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *arguments) -> None:
        pass


class SendingRetriesTest(unittest.TestCase):
    def test_a_piece_the_store_failed_to_take_is_sent_again(self) -> None:
        server = HTTPServer(("127.0.0.1", 0), FalteringStore)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        address = f"http://127.0.0.1:{server.server_port}"
        with tempfile.TemporaryDirectory() as temporary:
            folder = Path(temporary)
            (folder / "README.md").write_text("Export 42\n", encoding="utf-8")
            piece = {"exportPath": "README.md", "byteCount": 10, "sha256": "", "uploadUrl": f"{address}/0"}
            FalteringStore.sending_list = {"pieces": [piece]}
            tally = send_pieces(folder, f"{address}/list")
        server.shutdown()
        self.assertEqual((tally.sent, tally.failed), (1, []))


if __name__ == "__main__":
    unittest.main()
