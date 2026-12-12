"""The commands a file holds: each function that changes the data, and the file itself where it is one command.

A function is a command when its body matches a command pattern, or calls a command declared beside it. A
file is one command of its own, with no name, when it is an entry point or a type: a page's actions are not
called by name from anywhere else, and a C# handler is reached as its type.
"""
from __future__ import annotations

import re

from ..declarations import DeclaredFunction, declaredFunctions
from ..source_files import SourceFile

NAME = re.compile(r"[A-Za-z_]\w*")
WHOLE_FILE = ""
FIRST_LINE = 1


def commandLines(sourceFile: SourceFile, patterns: list) -> list[int]:
    text = "\n".join(sourceFile.lines)
    return sorted({text.count("\n", 0, found.start()) + FIRST_LINE for pattern in patterns for found in pattern.finditer(text)})


def holdsLine(function: DeclaredFunction, lineNumber: int) -> bool:
    return function.line <= lineNumber < function.line + function.lines


def namesInBody(sourceFile: SourceFile, function: DeclaredFunction) -> set[str]:
    body = sourceFile.lines[function.line:function.line + function.lines - 1]
    return set(NAME.findall("\n".join(body)))


def withCallersBesideThem(sourceFile: SourceFile, functions: list, commands: list) -> list:
    commandNames = {function.name for function in commands}
    callers = [function for function in functions
               if function not in commands and commandNames & namesInBody(sourceFile, function)]
    if not callers:
        return commands
    return withCallersBesideThem(sourceFile, functions, commands + callers)


def command(sourceFile: SourceFile, name: str, line: int) -> dict:
    return {"file": sourceFile.relative, "name": name, "line": line}


def readCommands(sourceFile: SourceFile, patterns: list, isOneCommand: bool) -> list[dict]:
    lines = commandLines(sourceFile, patterns)
    if not lines:
        return []
    if isOneCommand:
        return [command(sourceFile, WHOLE_FILE, lines[0])]
    functions = [function for function in declaredFunctions(sourceFile) if function.name]
    direct = [function for function in functions if any(holdsLine(function, line) for line in lines)]
    return [command(sourceFile, function.name, function.line)
            for function in withCallersBesideThem(sourceFile, functions, direct)]
