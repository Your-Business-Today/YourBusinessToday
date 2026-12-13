import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const migration = readFileSync('migrations/0372_legacy_archive_folders.sql', 'utf8');
const statements = migration.replace(/--.*$/gm, '');

describe('the legacy archive folders migration', () => {
	it('works each file’s folder out of its path, so the two never disagree, and drops nothing', () => {
		expect(statements).toContain('add column if not exists folder_path text\n\tgenerated always as');
		expect(statements).not.toMatch(/\bdrop (table|column|view)\b|\bdelete from\b|\bupdate public\./);
	});

	it('reads the folders and containers as the person asking may read the files', () => {
		expect(statements).toContain('create or replace view public.legacy_archive_folders with (security_invoker = true)');
		expect(statements).toContain('create or replace view public.legacy_archive_containers with (security_invoker = true)');
	});
});
