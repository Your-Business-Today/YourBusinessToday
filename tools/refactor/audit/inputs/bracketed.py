"""Reads what a bracket holds and the items a comma separates at its top level, whichever of ( [ { opened it."""
from __future__ import annotations

DEPTH_CHANGE = {"(": 1, "[": 1, "{": 1, ")": -1, "]": -1, "}": -1}
ITEM_SEPARATOR = ","


def topLevelItems(body: str) -> list[str]:
    items, depth, current = [], 0, ""
    for character in body:
        depth += DEPTH_CHANGE.get(character, 0)
        if character == ITEM_SEPARATOR and depth == 0:
            items.append(current)
            current = ""
            continue
        current += character
    return [*items, current]


def enclosedFrom(text: str, opening: int) -> str | None:
    depth = 0
    for position in range(opening, len(text)):
        depth += DEPTH_CHANGE.get(text[position], 0)
        if depth == 0:
            return text[opening + 1:position]
    return None
