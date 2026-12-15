"""What an unzipped export declares it holds, in the shape start_legacy_archive's manifest link takes."""
from __future__ import annotations

import csv
import hashlib
import sys
from pathlib import Path

from schema_types import read_column_types

kept_sql_file_names = ("database.bacpac", "schema.md", "README.md")
chunk_size = 1024 * 1024
utf8_with_or_without_mark = "utf-8-sig"


def fingerprint(path: Path) -> dict:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(chunk_size), b""):
            digest.update(chunk)
    return {"byteCount": path.stat().st_size, "sha256": digest.hexdigest()}


def read_table(csv_path: Path, column_types: dict) -> dict:
    csv.field_size_limit(sys.maxsize)
    with csv_path.open(newline="", encoding=utf8_with_or_without_mark) as stream:
        records = csv.reader(stream)
        header = next(records, [])
        row_count = sum(1 for _ in records)
    name = csv_path.stem
    types = column_types.get(name, {})
    columns = [{"name": column, "type": types.get(column, "")} for column in header]
    return {"name": name, "columns": columns, "rowCount": row_count, **fingerprint(csv_path)}


def read_files(files_folder: Path) -> list:
    if not files_folder.is_dir():
        return []
    stored = []
    for path in sorted(candidate for candidate in files_folder.rglob("*") if candidate.is_file()):
        container, *rest = path.relative_to(files_folder).parts
        if not rest:
            continue
        stored.append({"container": container, "path": "/".join(rest), **fingerprint(path)})
    return stored


def read_manifest(export_folder: Path) -> dict:
    schema = export_folder / "schema.md"
    column_types = read_column_types(schema.read_text(encoding=utf8_with_or_without_mark)) if schema.is_file() else {}
    tables_folder = export_folder / "tables"
    csv_paths = sorted(tables_folder.glob("*.csv")) if tables_folder.is_dir() else []
    sql_files = [{"name": name, **fingerprint(export_folder / name)} for name in kept_sql_file_names if (export_folder / name).is_file()]
    return {
        "tables": [read_table(path, column_types) for path in csv_paths],
        "files": read_files(export_folder / "files"),
        "sqlFiles": sql_files,
    }


def manifest_counts(manifest: dict) -> str:
    rows = sum(table["rowCount"] for table in manifest["tables"])
    pieces = manifest["tables"] + manifest["files"] + manifest["sqlFiles"]
    byte_count = sum(piece["byteCount"] for piece in pieces)
    largest = max((piece["byteCount"] for piece in pieces), default=0)
    sql_names = ", ".join(sql_file["name"] for sql_file in manifest["sqlFiles"]) or "none"
    missing = [name for name in kept_sql_file_names if name not in sql_names]
    lines = [
        f"{len(manifest['tables'])} tables ({rows} rows), {len(manifest['files'])} files, SQL files: {sql_names}.",
        f"{len(pieces)} pieces, {byte_count} bytes in all; the largest is {largest} bytes.",
    ]
    if missing:
        lines.append(f"Missing beside the tables: {', '.join(missing)}. The archive refuses an export without them.")
    return "\n".join(lines)
