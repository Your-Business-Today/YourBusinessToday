"""A relative import is read beside the file that makes it, never as any file of the same name."""
from __future__ import annotations

import unittest

from ..inputs.reach import Reach
from .fixtures import sourceFile


class RelativeImportTest(unittest.TestCase):
    def test_a_relative_import_is_the_file_beside_the_importer(self) -> None:
        besidePage = sourceFile("src/routes/goals/goalActions.ts")
        sameName = sourceFile("src/lib/server/mcp/actions/goalActions.ts")
        reach = Reach([sameName, besidePage])
        self.assertEqual(reach.resolveImport("./goalActions", "src/routes/goals/+page.server.ts"), besidePage.relative)
        self.assertEqual(reach.resolveImport("../actions/goalActions", "src/lib/server/mcp/tools/x.ts"), sameName.relative)
