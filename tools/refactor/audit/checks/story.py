"""The readability test's last reading, as the score's Story element.

The test is a reading made by a Claude session (the readability-test skill), not a count the audit can take, so
the audit reads what the last test wrote to tools/refactor/readability.json: every place the code does not read
as its story, against the lines the test read. Until a test has been run the element is not measured.
"""
from __future__ import annotations

import json
from pathlib import Path

from ..check_names import CheckName
from ..check_result import SKIPPED, checkResult
from ..repository_layout import READABILITY_READING

LINES_PER_THOUSAND = 1000
FINDING_KINDS = ["notASentence", "skippedStep", "contradiction", "missingStory"]
NOT_YET_READ = 'no readability reading yet: say "Run the readability test" to take one'
UNREADABLE = "tools/refactor/readability.json could not be read as the readability test writes it"


def readingOf(repositoryRoot: Path) -> dict | None:
    readingPath = repositoryRoot / READABILITY_READING
    try:
        reading = json.loads(readingPath.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError):
        return {}
    except FileNotFoundError:
        return None
    return reading if isinstance(reading, dict) else {}


def summaryOf(reading: dict) -> dict:
    findings = reading["findings"]
    countsByKind = {kind: sum(1 for finding in findings if finding.get("kind") == kind) for kind in FINDING_KINDS}
    thousandLinesRead = reading["linesRead"] / LINES_PER_THOUSAND
    return {
        "storyFindings": len(findings), **countsByKind, "thousandLinesRead": round(thousandLinesRead, 3),
        "readOn": reading.get("readOn", ""), "commit": reading.get("commit", ""),
    }


def isWellFormed(reading: dict) -> bool:
    findings = reading.get("findings")
    linesRead = reading.get("linesRead")
    return isinstance(findings, list) and isinstance(linesRead, int)


def check(repositoryRoot: Path) -> dict:
    reading = readingOf(repositoryRoot)
    if reading is None:
        return checkResult(CheckName.story, {SKIPPED: NOT_YET_READ}, [])
    if not isWellFormed(reading):
        return checkResult(CheckName.story, {SKIPPED: UNREADABLE}, [])
    return checkResult(CheckName.story, summaryOf(reading), reading["findings"])
