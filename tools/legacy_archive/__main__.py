"""Sends a shut-down system's unzipped export into a project's legacy archive in Your Business Today.

Run by the person's own Claude, on the machine that holds the unzipped export, alongside the connector's actions
start_legacy_archive, grant_legacy_archive_uploads, record_legacy_archive_arrivals and finish_legacy_archive:

    python3 tools/legacy_archive manifest <export folder> [<manifest upload link>]
        reads what the export holds (each table's CSV with its columns and rows, each stored file, and
        database.bacpac, schema.md and README.md, each with its size and SHA-256), prints the counts, and sends
        the manifest to the link start_legacy_archive gave; with no link it prints the manifest instead
    python3 tools/legacy_archive send <export folder> <sending list link>
        fetches the upload links grant_legacy_archive_uploads gave and sends each piece to its link; a piece
        already there is skipped, so a stopped run carries on, and a file not the size declared is not sent

Only the standard library is used, so it runs on any machine with Python 3.9 or later.
"""
from __future__ import annotations

import sys
from pathlib import Path

from export_manifest import read_manifest, manifest_counts
from sending import send_json, send_pieces

usage = __doc__ or ""


def run_manifest(export_folder: Path, link: str | None) -> int:
    manifest = read_manifest(export_folder)
    print(manifest_counts(manifest))
    if link is None:
        import json

        print(json.dumps(manifest, indent=1))
        return 0
    send_json(link, manifest)
    print("Manifest sent. Call grant_legacy_archive_uploads next.")
    return 0


def run_send(export_folder: Path, link: str) -> int:
    tally = send_pieces(export_folder, link)
    print(tally.sentence())
    return 0 if tally.is_clean() else 1


def main(arguments: list[str]) -> int:
    if len(arguments) < 2 or arguments[0] not in ("manifest", "send"):
        print(usage)
        return 2
    export_folder = Path(arguments[1])
    if not export_folder.is_dir():
        print(f"{export_folder} is not a folder. Unzip the export first and name the folder it went into.")
        return 2
    link = arguments[2] if len(arguments) > 2 else None
    if arguments[0] == "manifest":
        return run_manifest(export_folder, link)
    if link is None:
        print("send needs the link grant_legacy_archive_uploads gave.")
        return 2
    return run_send(export_folder, link)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
