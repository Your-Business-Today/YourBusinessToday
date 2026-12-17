"""The protocol a kit server speaks over stdin and stdout, in the standard library alone, so a repository installs
nothing: the project-process server and a customer portal's portals server both answer through it."""
from __future__ import annotations

import json
import sys

PROTOCOL_VERSION = "2024-11-05"
METHOD_NOT_FOUND = -32601
INITIALIZE = "initialize"
LIST_TOOLS = "tools/list"
CALL_TOOL = "tools/call"


def send(payload: dict) -> None:
    sys.stdout.write(json.dumps(payload) + "\n")
    sys.stdout.flush()


def respond(identifier: object, result: dict) -> None:
    send({"jsonrpc": "2.0", "id": identifier, "result": result})


def refuse(identifier: object, message: str) -> None:
    send({"jsonrpc": "2.0", "id": identifier, "error": {"code": METHOD_NOT_FOUND, "message": message}})


def asText(text: str) -> dict:
    return {"content": [{"type": "text", "text": text}]}


def handshake(serverDetails: dict) -> dict:
    return {"protocolVersion": PROTOCOL_VERSION, "capabilities": {"tools": {}}, "serverInfo": serverDetails}


def serve(answer) -> None:
    for line in sys.stdin:
        if line.strip():
            answer(json.loads(line))
