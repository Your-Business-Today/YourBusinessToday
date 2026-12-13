import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { findDataLoss } from '$lib/server/migrations/migrationDataLoss';

const migrationFile = 'migrations/0435_deploy_on_merge.sql';
const migration = readFileSync(migrationFile, 'utf8');
const statements = migration.replace(/--.*$/gm, '');

describe('the migration that lets a project deploy on merge', () => {
	it('adds the setting off for every project, and ticks none', () => {
		expect(statements).toContain('add column if not exists deploys_on_merge boolean not null default false');
		expect(statements).not.toMatch(/\bupdate\b/i);
		expect(statements).not.toMatch(/\bdefault true\b/i);
	});

	it('lets a run be started by a merge while keeping the window and Deploy now', () => {
		expect(statements).toContain("check (started_by in ('window', 'manual', 'merge'))");
	});

	it('takes away nothing already there and can run twice', () => {
		expect(findDataLoss(migrationFile, migration)).toEqual([]);
		expect(statements).toContain('drop constraint if exists project_deploy_windows_started_by_check');
	});
});
