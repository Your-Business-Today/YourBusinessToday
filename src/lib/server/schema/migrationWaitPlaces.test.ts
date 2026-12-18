import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

const sourceFolder = 'src';
const classifierHome = 'src/lib/server/schema/migrationWaits.ts';
const classifierCall = /\bisSchemaNotYetMigrated\(/;
const waitCall = /\bisWaitingOnMigration\(/;

const readersEveryRequestRuns = [
	'src/lib/server/approachRanking/rankWriter.ts',
	'src/lib/server/auth/secondStep/emailedSecondStepReads.ts',
	'src/lib/server/boardroom/getDirectorsOfOrganisation.ts',
	'src/lib/server/frame/pickProjects.ts',
	'src/lib/server/legacyArchives/legacyDataTab.ts',
	'src/lib/server/organisations/getMembershipsOfOrganisations.ts',
	'src/lib/server/organisations/getSwitchedOnModules.ts',
	'src/lib/server/organisations/isOnAnyOrganisation.ts',
	'src/lib/server/prospecting/readProspectingCounts.ts',
	'src/lib/server/selfDeclaredBusiness/selfDeclaredBusinessRecord.ts',
	'src/lib/server/termsAcceptance/termsAcceptances.ts',
	'src/lib/server/tradeReady/readTradeReadyAccount.ts'
];

const doorsThatSayAMigrationIsMissing = [
	'src/lib/server/mcp/mcpMethods.ts',
	'src/routes/api/demo/[token]/mcp/+server.ts',
	'src/routes/demo/+page.server.ts',
	'src/routes/demo/[token]/+page.server.ts'
];

function sourceFilesUnder(folder: string): string[] {
	return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
		const path = join(folder, entry.name);
		if (entry.isDirectory()) return sourceFilesUnder(path);
		return [relative('.', path)];
	});
}

const codeFiles = sourceFilesUnder(sourceFolder).filter((path) => /\.(ts|svelte)$/.test(path) && !/\.test\.ts$/.test(path));

function filesCalling(call: RegExp): string[] {
	return codeFiles.filter((path) => call.test(readFileSync(path, 'utf8'))).sort();
}

describe('a read that fails before its migration is never mistaken for an empty one', () => {
	it('classifies a missing table, column or function in one place only', () => {
		expect(filesCalling(classifierCall)).toEqual([classifierHome]);
	});

	it('answers empty only on the paths every request runs, and says so at the doors that tell the caller', () => {
		const allowed = [...readersEveryRequestRuns, ...doorsThatSayAMigrationIsMissing].sort();
		const callers = filesCalling(waitCall).filter((path) => path !== classifierHome);
		expect(callers).toEqual(allowed);
	});
});
