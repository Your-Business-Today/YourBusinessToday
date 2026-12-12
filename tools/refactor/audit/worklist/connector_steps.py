"""The commands the connector lacks, as plan steps: one for each command the site offers and no tool reaches."""
from __future__ import annotations

GIVE_IT_A_TOOL = (
    "Add the tool or action beside its siblings, calling this same command with its own checks at its gate, and "
    "make sure a read hands over every id it takes. If the command is written in the page itself, move it to a "
    "module both sides call. Only a door the connector can never be, a sign-in or a provider's webhook, is "
    "recorded in `connectorCoverage.exemptGlobs`."
)


def commandNamed(command: dict) -> str:
    if command["name"]:
        return f"`{command['name']}` in `{command['file']}`"
    return f"what `{command['file']}` writes"


def connectorStep(passName: str, command: dict) -> dict:
    doors = ", ".join(f"`{door}`" for door in command["reachedFrom"])
    return {
        "pass": passName,
        "title": f"Give the connector {commandNamed(command)}",
        "detail": f"The site runs it from {doors}; nothing in the connector reaches it. {GIVE_IT_A_TOOL}",
    }


def connectorSteps(passName: str, connectorCoverage: dict) -> list[dict]:
    offenders = connectorCoverage.get("offenders", {})
    return [connectorStep(passName, command) for command in offenders.get("withoutConnector", [])]
