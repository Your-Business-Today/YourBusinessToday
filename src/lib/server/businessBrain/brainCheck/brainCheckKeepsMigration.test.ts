import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { brainCheckLimits, everyBrainCheckKind } from '$lib/data/brainCheck';
import { findDataLoss } from '$lib/server/migrations/migrationDataLoss';

const migrationFile = 'migrations/0463_business_brain_check_keeps.sql';
const migration = readFileSync(migrationFile, 'utf8');
const statements = migration.replace(/--.*$/gm, '');

describe('the brain check keeps migration', () => {
	it('takes away nothing already there and can run twice', () => {
		expect(findDataLoss(migrationFile, migration)).toEqual([]);
		expect(statements).toContain('create table if not exists public.business_brain_check_keeps');
		expect(statements).toContain('drop policy if exists');
	});

	it('holds exactly the kinds the check names and the reason length the doors check', () => {
		for (const kind of everyBrainCheckKind) expect(statements).toContain(`'${kind}'`);
		expect(statements).toContain(`char_length(reason) between 1 and ${brainCheckLimits.longestKeepReason}`);
	});

	it('is open only to people with the brain module', () => {
		expect(statements).toContain('enable row level security');
		expect(statements).toContain("can_use_organisation_module(organisation_id, 'business_brain')");
	});
});
