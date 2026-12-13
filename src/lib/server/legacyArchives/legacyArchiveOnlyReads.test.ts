import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { legacyArchiveFileActions } from '$lib/server/mcp/actions/legacyArchiveFileActions';
import { legacyArchiveReadActions } from '$lib/server/mcp/actions/legacyArchiveReadActions';

const legacyDataRoutes = 'src/routes/projects/[projectId]/legacy-data';
const readingModules = [
	'src/lib/server/legacyArchives/supabaseArchiveReading.ts',
	'src/lib/server/legacyArchives/legacyDataPageLoads.ts',
	'src/lib/server/legacyArchives/legacyDataTab.ts',
	'src/lib/server/mcp/actions/legacyArchiveReadRuns.ts',
	'src/lib/server/legacyArchives/supabaseArchiveFiles.ts',
	'src/lib/server/legacyArchives/supabaseArchiveSqlFiles.ts',
	'src/lib/server/legacyArchives/legacyArchivePieceLinks.ts',
	'src/lib/server/legacyArchives/legacyArchiveFilePageLoads.ts',
	'src/lib/server/legacyArchives/rowFileLinks.ts',
	'src/lib/server/mcp/actions/legacyArchiveFileRuns.ts'
];
const writingCalls = /\.(insert|update|upsert|delete|rpc|upload|remove|move|copy)\(/;
const writingExports = /export const (actions|POST|PUT|PATCH|DELETE)\b/;

function filesUnder(folder: string): string[] {
	return readdirSync(folder).flatMap((name) => {
		const path = join(folder, name);
		return statSync(path).isDirectory() ? filesUnder(path) : [path];
	});
}

describe('nothing that reads a legacy archive can change it', () => {
	it('offers no connector read that writes', () => {
		const reads = [...legacyArchiveReadActions, ...legacyArchiveFileActions];
		expect(reads.every((action) => !action.isWrite)).toBe(true);
	});

	it('gives the Legacy data pages no form action and no writing request', () => {
		const pageFiles = filesUnder(legacyDataRoutes);
		expect(pageFiles.length).toBeGreaterThan(0);
		for (const file of pageFiles) expect(readFileSync(file, 'utf8'), file).not.toMatch(writingExports);
		for (const file of pageFiles) expect(readFileSync(file, 'utf8'), file).not.toMatch(/method="POST"/i);
	});

	it('reads the archive with selects alone, in every module the pages and the reads use', () => {
		for (const file of readingModules) expect(readFileSync(file, 'utf8'), file).not.toMatch(writingCalls);
	});
});
