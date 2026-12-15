import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { organisationConnectorLimits as limits } from '$lib/data/organisationConnectors';
import { findDataLoss } from '$lib/server/migrations/migrationDataLoss';

const migrationFile = 'migrations/0464_organisation_connectors.sql';
const migration = readFileSync(migrationFile, 'utf8');
const statements = migration.replace(/--.*$/gm, '');

describe('the organisation connectors migration', () => {
	it('takes away nothing already there and can run twice', () => {
		expect(findDataLoss(migrationFile, migration)).toEqual([]);
		expect(statements).toContain('create table if not exists public.organisation_connectors');
	});

	it('holds the lengths the connector checks', () => {
		expect(statements).toContain(`char_length(name) between 1 and ${limits.longestName}`);
		expect(statements).toContain(`char_length(holds) between 1 and ${limits.longestHolds}`);
	});

	it('is read and written by the server alone', () => {
		expect(statements).toContain('enable row level security');
		expect(statements).not.toContain('create policy');
	});
});
