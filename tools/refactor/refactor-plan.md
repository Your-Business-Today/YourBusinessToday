# Refactoring plan

Written by the code quality check at a score of 99.9%. These are the steps a refactor of this repository follows, in this order; a round takes the next steps from the top. The plan is measured, so a finished step is gone the next time the check runs. The facts are measured; the judgement is the round's.

## The order

**Pass 3 — Utility function identification**

1. Give `parseDocumentUpload / parseVersionUpload` one home. The same function, word for word: 8 lines, identical in 2 files: src/lib/server/projectDocuments/documentVersionRecord.ts, src/lib/server/projectDocuments/projectDocumentRecord.ts. Evidence: 0/2 bound from their own markup, 0/2 framework-invoked, 2/2 imported elsewhere.
2. Give `kindsListedIn` one home. The same function, word for word: 5 lines, identical in 3 files: src/lib/server/clients/clientRenamedMigration.test.ts, src/lib/server/clients/websitePitchEventsMigration.test.ts, src/lib/server/workflowMap/mapConfirmationMigration.test.ts. Evidence: 0/3 bound from their own markup, 0/3 framework-invoked, 0/3 imported elsewhere.
3. Give `raisingRefusal / whiteboardRoomRefusal` one home. The same function, word for word: 5 lines, identical in 2 files: src/lib/data/chat/validateChatDecision.ts, src/lib/data/chat/validateChatWhiteboard.ts. Evidence: 0/2 bound from their own markup, 0/2 framework-invoked, 2/2 imported elsewhere.
4. Give `textLeftOutAsBlank / wordsOf` one home. The same function, word for word: 5 lines, identical in 2 files: src/lib/data/chat/validateChatMessage.ts, src/lib/data/fieldChecks.ts. Evidence: 0/2 bound from their own markup, 0/2 framework-invoked, 1/2 imported elsewhere.
5. Give `acceptanceForm / formWith` one home. The same function, word for word: 5 lines, identical in 2 files: src/lib/server/projects/readTaskDeletionRequest.test.ts, src/lib/server/termsAcceptance/readAcceptanceForm.test.ts. Evidence: 0/2 bound from their own markup, 0/2 framework-invoked, 0/2 imported elsewhere.

**Pass 5 — The sweep to zero**

6. Duplication %: 0.14 to zero. Scores 99.3% at weight 8; the offenders are in audit.json under details.duplication, fifty at a time.
7. Accessor names that want to be a property: 2 to zero. Scores 99.8% at weight 6; the offenders are in audit.json under details.accessorNames, fifty at a time.
8. Inline magic values: 2 to zero. Scores 100.0% at weight 4; the offenders are in audit.json under details.magicValues, fifty at a time.

## The detail behind the first targets
