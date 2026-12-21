"""An import is read as the file it names: beside the importer when relative, and with a dotted name such as `+page.server` kept whole."""
from __future__ import annotations

import unittest

from ..inputs.reach import Reach
from .fixtures import sourceFile

SITE_ACTIONS = "src/lib/server/connector/siteActions.ts"
IMPORT_CASES = [
    ("./goalActions", "src/routes/goals/+page.server.ts", "src/routes/goals/goalActions.ts"),
    ("../actions/goalActions", "src/lib/server/mcp/tools/x.ts", "src/lib/server/mcp/actions/goalActions.ts"),
    ("../../../routes/(app)/boats/[boatId]/+page.server", SITE_ACTIONS, "src/routes/(app)/boats/[boatId]/+page.server.ts"),
    ("../../routes/x/+page.server", "src/lib/connector/siteActions.ts", "src/routes/x/+page.server.ts"),
    ("$lib/server/database.server", "src/routes/x/+page.server.ts", "src/lib/server/database.server.ts"),
    ("./listingCommands.js", "src/lib/server/listings/index.ts", "src/lib/server/listings/listingCommands.ts"),
    ("$lib/components/BoatCard.svelte", "src/routes/x/+page.svelte", "src/lib/components/BoatCard.svelte"),
]
SOURCE_FILES = [
    "src/routes/goals/goalActions.ts",
    "src/lib/server/mcp/actions/goalActions.ts",
    "src/routes/(app)/boats/[boatId]/+page.server.ts",
    "src/routes/(app)/boats/[boatId]/+page.svelte",
    "src/routes/x/+page.server.ts",
    "src/routes/x/+page.svelte",
    "src/lib/server/database.server.ts",
    "src/lib/server/listings/listingCommands.ts",
    "src/lib/components/BoatCard.svelte",
]


class ImportResolutionTest(unittest.TestCase):
    def test_each_import_is_the_file_it_names(self) -> None:
        reach = Reach([sourceFile(path) for path in SOURCE_FILES])
        resolved = [(module, reach.resolveImport(module, importer)) for module, importer, _ in IMPORT_CASES]
        self.assertEqual(resolved, [(module, expected) for module, _, expected in IMPORT_CASES])
