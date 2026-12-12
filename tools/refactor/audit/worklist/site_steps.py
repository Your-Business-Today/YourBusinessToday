"""The commands the site lacks, as plan steps: one for each command the connector offers and no page reaches."""
from __future__ import annotations

from .connector_steps import commandNamed

GIVE_IT_A_PRESS = (
    "Put it on the page where the person would look for it, as a form or a button that runs this same command, "
    "or hands its form to the connector's action by name, with the form mirroring the limits the action checks. "
    "A press that emails someone shows who it goes to and what it says before it sends. Only what a person's "
    "Claude alone ever does, such as reading a prompt the connector serves, is recorded in "
    "`connectorCoverage.connectorOnlyGlobs`."
)


def siteStep(passName: str, command: dict) -> dict:
    tools = ", ".join(f"`{door}`" for door in command["reachedFrom"])
    return {
        "pass": passName,
        "title": f"Give the site {commandNamed(command)}",
        "detail": f"The connector runs it from {tools}; no page, route or endpoint reaches it. {GIVE_IT_A_PRESS}",
    }


def siteSteps(passName: str, siteCoverage: dict) -> list[dict]:
    offenders = siteCoverage.get("offenders", {})
    return [siteStep(passName, command) for command in offenders.get("withoutSite", [])]
