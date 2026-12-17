"""Runs every audit check, scores the result and writes the report.

Usage: python3 -m tools.refactor.audit.run_audit [repositoryRoot] [--output outputDirectory] [--fast]
--fast carries the duplication figure forward from the baseline instead of measuring it again, for the
readings taken between the steps of a round; the first and last readings of a round are always full.
A full reading that cannot measure duplication carries the baseline's figure too, and says so after the score.
Requires Python 3.10+.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

from . import carried_duplication, report
from .check_names import CheckName
from .checks import (
    accessor_names, comments, conditions, connector_coverage, design_patterns, file_length,
    function_names, function_shape, input_validation, magic_values, naming, orphans, prose, site_coverage, story,
)
from .inventory import file_areas, pages_and_widgets
from .site import site_definition
from .score.calculate import calculate
from .source_files import loadRules, resolveSourceFiles

FILE_CHECKS = [
    file_length, function_shape, function_names, accessor_names, naming, comments, magic_values,
    prose, conditions, orphans, design_patterns, pages_and_widgets, site_definition, connector_coverage,
    site_coverage,
]
BASELINE_FILE = "baseline.json"
RUN_AS_SCRIPT = "__main__"


def parseArguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Audit a repository against rules.json.")
    parser.add_argument("repositoryRoot", nargs="?", default="../..")
    parser.add_argument("--output", default="audit-output")
    parser.add_argument("--fast", action="store_true")
    return parser.parse_args()


def runChecks(repositoryRoot: Path, rules: dict, baselinePath: Path, isFast: bool) -> dict:
    sourceFiles = resolveSourceFiles(repositoryRoot, rules)
    results = {}
    for module in FILE_CHECKS:
        result = module.check(sourceFiles, rules)
        results[result["name"]] = result
    results["fileAreas"] = file_areas.check(repositoryRoot, sourceFiles, rules)
    results["inputValidation"] = input_validation.check(repositoryRoot, sourceFiles, rules)
    results[CheckName.story] = story.check(repositoryRoot)
    results[CheckName.duplication] = carried_duplication.reading(repositoryRoot, rules, baselinePath, isFast)
    return results


def sayUnmeasuredDuplication(duplication: dict) -> None:
    notice = carried_duplication.unmeasuredNotice(duplication["summary"])
    if notice:
        print(notice)


def audit(repositoryRoot: Path, outputDirectory: Path, isFast: bool = False) -> dict:
    rules = loadRules(repositoryRoot)
    results = runChecks(repositoryRoot, rules, outputDirectory.parent / BASELINE_FILE, isFast)
    score = calculate(report.flattenSummaries(results), rules)
    outputDirectory.mkdir(parents=True, exist_ok=True)
    jsonPath = report.writeJson(results, score, repositoryRoot, outputDirectory)
    markdownPath = report.writeMarkdown(results, score, outputDirectory)
    print(f"Code quality score {score['overall']}% — wrote {jsonPath} and {markdownPath}")
    sayUnmeasuredDuplication(results[CheckName.duplication])
    return score


def main() -> int:
    arguments = parseArguments()
    audit(Path(arguments.repositoryRoot).resolve(), Path(arguments.output), arguments.fast)
    return 0


if __name__ == RUN_AS_SCRIPT:
    sys.exit(main())
