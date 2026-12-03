import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AzureCostMatchKinds, AzureCostSourceLimits } from '$lib/data/books/azure/azureCostSourceRules';
import { tablesKeptByOrganisation } from '$lib/server/organisationExport/tablesKeptByOrganisation';
import { UsageReadFrom } from './azureCostShare';
import { azureCostSourcesTable } from './azureCostSources';

const statements = readFileSync('migrations/0313_azure_client_costs.sql', 'utf8').replace(/^--.*$/gm, '');

describe('migration 0313, the Azure shared cost and where each client’s Azure cost is found', () => {
	it('holds the same choices and limits as the rules', () => {
		const kinds = Object.values(AzureCostMatchKinds).map((kind) => `'${kind}'`);
		expect(statements).toContain(`check (match_kind in (${kinds.join(', ')}))`);
		expect(statements).toContain(`char_length(match_value) <= ${AzureCostSourceLimits.longestMatchValue}`);
		expect(statements).toContain(`check (usage_read_from in ('${UsageReadFrom.azure}'))`);
	});

	it('is read by the server alone and goes out with the organisation’s data', () => {
		expect(statements).toContain(`alter table public.${azureCostSourcesTable} enable row level security;`);
		expect(tablesKeptByOrganisation).toContain(azureCostSourcesTable);
		expect(statements).not.toMatch(/create policy/);
	});

	it('only adds, and gives up on a lock in seconds', () => {
		expect(statements).not.toMatch(/\bdrop (table|column)\b|\bdelete from\b|\bupdate public\./);
		expect(statements).toContain("set local lock_timeout = '10s';");
	});
});
