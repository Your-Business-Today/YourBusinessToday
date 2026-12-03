import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LegacyArchiveLimits, administratorsOnlySqlFile, keptSqlFileNames } from '$lib/legacyArchives/legacyArchiveLimits';
import { legacyArchiveBucket } from './legacyArchiveBucket';

const migration = readFileSync('migrations/0309_legacy_archives.sql', 'utf8');
const statements = migration.replace(/--.*$/gm, '');
const archiveTables = ['legacy_archives', 'legacy_archive_tables', 'legacy_archive_files', 'legacy_archive_sql_files'];
const serverOnlyFunctions = ['writable_legacy_archive', 'lay_out_legacy_archive', 'record_legacy_archive_arrivals', 'complete_legacy_archive'];

describe('the legacy archives migration', () => {
	it('creates only tables of its own, behind a guard, and never lets one go with its project', () => {
		const created = [...statements.matchAll(/create table if not exists public\.(\w+)/g)].map((match) => match[1]);
		expect(created).toEqual(archiveTables);
		expect(statements).toContain("raise exception 'public.legacy_archives already exists in another shape");
		expect(statements).not.toContain('on delete cascade');
	});

	it('lets people only read, through their project, and the bacpac only to an administrator', () => {
		for (const table of archiveTables) expect(statements).toContain(`alter table public.${table} enable row level security;`);
		const policies = statements.split('create policy').slice(1);
		for (const policy of policies) expect(policy).toMatch(/for select using/);
		expect(statements).toContain(`sql_file.file_name = '${administratorsOnlySqlFile}'`);
		expect(statements).toContain('public.is_administrator()');
	});

	it('runs the writing functions for the server alone', () => {
		for (const name of serverOnlyFunctions) {
			expect(statements).toContain(`revoke all on function public.${name}(`);
			expect(statements).toMatch(new RegExp(`grant execute on function public\\.${name}\\([^)]*\\) to service_role;`));
		}
	});

	it('holds each column and the bucket to the limits the connector checks', () => {
		const { longestSourceSystem, longestExportReference, longestTableName, longestContainer, longestFilePath, mostColumns, largestPieceByteCount, mostDeclaredRows } = LegacyArchiveLimits;
		expect(statements).toContain(`char_length(source_system) between 1 and ${longestSourceSystem}`);
		expect(statements).toContain(`char_length(export_reference) between 1 and ${longestExportReference}`);
		expect(statements).toContain(`char_length(table_name) between 1 and ${longestTableName}`);
		expect(statements).toContain(`char_length(container) between 1 and ${longestContainer}`);
		expect(statements).toContain(`char_length(file_path) between 1 and ${longestFilePath}`);
		expect(statements).toContain(`jsonb_array_length(columns) <= ${mostColumns}`);
		expect(statements).toContain(`declared_row_count between 0 and ${mostDeclaredRows}`);
		expect(statements).toContain(`byte_count between 0 and ${largestPieceByteCount}`);
		expect(statements).toContain(`file_name in (${keptSqlFileNames.map((name) => `'${name}'`).join(', ')})`);
		expect(statements).toContain(`values ('${legacyArchiveBucket}', '${legacyArchiveBucket}', false, ${largestPieceByteCount}, null)`);
	});
});
