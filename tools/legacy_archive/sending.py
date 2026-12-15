"""Sends the pieces of an export to the upload links Your Business Today granted, and the manifest to its link."""
from __future__ import annotations

import json
import mimetypes
import urllib.error
import urllib.request
from dataclasses import dataclass, field
from pathlib import Path

octet_stream = "application/octet-stream"
already_there_words = ("already exists", "duplicate")
not_reached = "not reached"
store_faltered = "the store faltered with"
worth_another_attempt = (not_reached, store_faltered)
attempts = 3
seconds_without_an_answer = 300
first_server_fault = 500


@dataclass
class Tally:
    sent: int = 0
    already_there: int = 0
    not_as_declared: list = field(default_factory=list)
    failed: list = field(default_factory=list)

    def is_clean(self) -> bool:
        return not self.not_as_declared and not self.failed

    def sentence(self) -> str:
        lines = [f"Sent {self.sent}, already there {self.already_there}."]
        if self.not_as_declared:
            lines.append("Not sent, not the size the manifest declares: " + ", ".join(self.not_as_declared))
        if self.failed:
            lines.append("Failed, run send again to retry: " + "; ".join(self.failed))
        lines.append("Call record_legacy_archive_arrivals next.")
        return "\n".join(lines)


def put(link: str, body, content_type: str, length: int) -> str:
    request = urllib.request.Request(link, data=body, method="PUT", headers={"content-type": content_type, "content-length": str(length)})
    try:
        with urllib.request.urlopen(request, timeout=seconds_without_an_answer) as response:
            return "sent" if response.status < 300 else f"answered {response.status}"
    except urllib.error.HTTPError as refusal:
        return outcome_of_refusal(refusal)


def outcome_of_refusal(refusal: urllib.error.HTTPError) -> str:
    said = refusal.read().decode("utf-8", "replace")
    if any(words in said.lower() for words in already_there_words):
        return "already there"
    if refusal.code >= first_server_fault:
        return f"{store_faltered} {refusal.code}: {said[:200]}"
    return f"answered {refusal.code}: {said[:200]}"


def send_json(link: str, document: dict) -> None:
    body = json.dumps(document).encode("utf-8")
    outcome = put(link, body, "application/json", len(body))
    if outcome != "sent":
        raise SystemExit(f"The manifest was not sent: {outcome}")


def send_file(link: str, path: Path) -> str:
    content_type = mimetypes.guess_type(path.name)[0] or octet_stream
    outcome = ""
    for _ in range(attempts):
        try:
            with path.open("rb") as stream:
                outcome = put(link, stream, content_type, path.stat().st_size)
        except (urllib.error.URLError, OSError) as unreached:
            outcome = f"{not_reached}: {unreached}"
        if not outcome.startswith(worth_another_attempt):
            return outcome
    return outcome


def send_pieces(export_folder: Path, sending_list_link: str) -> Tally:
    with urllib.request.urlopen(sending_list_link, timeout=seconds_without_an_answer) as response:
        sending_list = json.load(response)
    tally = Tally()
    for piece in sending_list["pieces"]:
        path = export_folder / piece["exportPath"]
        if not path.is_file() or path.stat().st_size != piece["byteCount"]:
            tally.not_as_declared.append(piece["exportPath"])
            continue
        outcome = send_file(piece["uploadUrl"], path)
        if outcome == "sent":
            tally.sent += 1
        elif outcome == "already there":
            tally.already_there += 1
        else:
            tally.failed.append(f"{piece['exportPath']} {outcome}")
    return tally
