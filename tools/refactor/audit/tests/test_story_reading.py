"""The Story element: the readability test's last reading weighs enough that code which does not read as its
story cannot score near 100%, the gate never holds it, and each finding opens the plan."""
from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

from ..check_names import CheckName
from ..checks import story
from ..gate import RATCHETED_FIGURES
from ..repository_layout import READABILITY_READING
from ..score.calculate import calculate
from ..score.element_keys import ElementKey
from ..worklist.story_steps import STORY, storySteps

NEAR_PERFECT = 90
LINES_READ = 600
FINDING = {"file": "api/People/DeleteStaffProfile.cs", "line": 21, "kind": "missingStory",
           "what": "Deleting a person deletes the keys they still hold.", "missing": "a hand-back before the delete"}
TIDY_SUMMARIES = {CheckName.fileLength: {"filesOverLimit": 0, "totalFiles": 40}}


def repositoryWith(reading: dict | None) -> Path:
    root = Path(tempfile.mkdtemp())
    if reading is not None:
        readingPath = root / READABILITY_READING
        readingPath.parent.mkdir(parents=True)
        readingPath.write_text(json.dumps(reading))
    return root


def storyRow(score: dict) -> dict:
    return next(row for row in score["elements"] if row["key"] == ElementKey.storyFindings)


class StoryReadingTest(unittest.TestCase):
    def test_no_reading_leaves_the_element_unmeasured(self) -> None:
        result = story.check(repositoryWith(None))
        self.assertIn("Run the readability test", result["summary"]["skipped"])
        self.assertFalse(storyRow(calculate({CheckName.story: result["summary"]}, {}))["isMeasured"])

    def test_a_reading_full_of_findings_keeps_tidy_code_far_from_perfect(self) -> None:
        reading = {"linesRead": LINES_READ, "findings": [FINDING] * 11, "readOn": "2026-12-16", "commit": "62295bcb"}
        summaries = {**TIDY_SUMMARIES, CheckName.story: story.check(repositoryWith(reading))["summary"]}
        score = calculate(summaries, {})
        self.assertEqual(storyRow(score)["score"], 0.0)
        self.assertLess(score["overall"], NEAR_PERFECT)

    def test_a_clean_reading_scores_the_story_whole(self) -> None:
        reading = {"linesRead": LINES_READ, "findings": []}
        summary = story.check(repositoryWith(reading))["summary"]
        self.assertEqual(storyRow(calculate({CheckName.story: summary}, {}))["score"], 100.0)

    def test_a_reading_not_in_the_tests_shape_is_said_and_not_scored(self) -> None:
        result = story.check(repositoryWith({"findings": "eleven"}))
        self.assertIn("could not be read", result["summary"]["skipped"])

    def test_the_gate_never_holds_the_story(self) -> None:
        self.assertNotIn(CheckName.story, {checkName for checkName, _ in RATCHETED_FIGURES})

    def test_each_finding_is_a_step_of_the_first_pass(self) -> None:
        audit = {"details": {CheckName.story: {"offenders": [FINDING]}}}
        steps = storySteps(audit)
        self.assertEqual([step["pass"] for step in steps], [STORY])
        self.assertIn("line 21 is missing a story", steps[0]["title"])
        self.assertIn("a hand-back before the delete", steps[0]["detail"])

