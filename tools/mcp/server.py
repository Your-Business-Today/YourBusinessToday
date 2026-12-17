"""The project-process server: every process the kit offers, as a tool named for that process.

Naming a tool runs that process and no other - there is no nearest match to fall into, which is the point.
It speaks the protocol over stdin and stdout in the standard library alone, so a repository installs nothing.

Usage: python3 tools/mcp/server.py [repositoryRoot]
"""
from __future__ import annotations

import sys
from pathlib import Path

from protocol import CALL_TOOL, INITIALIZE, LIST_TOOLS, asText, handshake, refuse, respond, serve
from registry import loadProcesses, processNamed, toolsFrom
from run_process import resultFor

VERSION_PATH = Path("tools") / "refactor" / "kit-version"
RUN_AS_SCRIPT = "__main__"


def serverDetails(repositoryRoot: Path) -> dict:
    versionPath = repositoryRoot / VERSION_PATH
    version = versionPath.read_text(encoding="utf-8").strip() if versionPath.exists() else "unknown"
    return {"name": "project-process", "version": version}


def namesOffered(processes: list) -> str:
    return ", ".join(process["tool"] for process in processes)


def answerCall(request: dict, repositoryRoot: Path) -> None:
    processes = loadProcesses(repositoryRoot)
    parameters = request.get("params", {})
    toolName = parameters.get("name", "")
    identifier = request.get("id")
    process = processNamed(processes, toolName)
    if process is None:
        refuse(identifier, f"The kit has no process called {toolName}. It offers: {namesOffered(processes)}.")
        return
    respond(identifier, asText(resultFor(process, repositoryRoot)))


def answer(request: dict, repositoryRoot: Path) -> None:
    method = request.get("method", "")
    identifier = request.get("id")
    if method == INITIALIZE:
        respond(identifier, handshake(serverDetails(repositoryRoot)))
        return
    if method == LIST_TOOLS:
        respond(identifier, {"tools": toolsFrom(loadProcesses(repositoryRoot))})
        return
    if method == CALL_TOOL:
        answerCall(request, repositoryRoot)
        return
    if identifier is not None:
        refuse(identifier, f"Unsupported method {method}.")


def main() -> int:
    repositoryRoot = Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
    serve(lambda request: answer(request, repositoryRoot))
    return 0


if __name__ == RUN_AS_SCRIPT:
    sys.exit(main())
