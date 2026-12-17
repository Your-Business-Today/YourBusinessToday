"""The first pass of the plan: each place the last readability test found the code does not read as its story."""
from __future__ import annotations

from ..check_names import CheckName

STORY = "Pass 0 — The story"
KIND_WORDS = {
    "notASentence": "does not read as a sentence",
    "skippedStep": "skips a step of its story",
    "contradiction": "contradicts another part",
    "missingStory": "is missing a story",
}
REREAD = (
    "Fix it in the domain's words, then run the readability test again on the files it touched: the Story element "
    "moves only when a new reading says so."
)


def placeOf(finding: dict) -> str:
    line = finding.get("line")
    return f"`{finding.get('file', '?')}` line {line}" if line else f"`{finding.get('file', '?')}`"


def storyStep(finding: dict) -> dict:
    kindWords = KIND_WORDS.get(finding.get("kind", ""), "does not read as its story")
    missing = finding.get("missing", "")
    suggestion = f" What the language suggests is missing: {missing}." if missing else ""
    return {
        "pass": STORY,
        "title": f"{placeOf(finding)} {kindWords}",
        "detail": f"{finding.get('what', '')}{suggestion} {REREAD}",
    }


def storySteps(audit: dict) -> list[dict]:
    findings = audit["details"].get(CheckName.story, {}).get("offenders", [])
    return [storyStep(finding) for finding in findings if isinstance(finding, dict)]
