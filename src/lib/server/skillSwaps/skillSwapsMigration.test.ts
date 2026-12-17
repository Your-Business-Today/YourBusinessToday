import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { skillSwapLimits } from '$lib/data/skillSwaps/skillSwap';

const migration = readFileSync('migrations/0501_skill_swaps.sql', 'utf8');
const statements = migration.replace(/--.*$/gm, '');

describe('the skill swap migration holds the same limits as the service', () => {
	it('creates the board and its offers and drops nothing', () => {
		const created = [...statements.matchAll(/create table if not exists public\.(\w+)/g)].map((match) => match[1]);
		expect(created).toEqual(['skill_swap_ads', 'skill_swap_offers']);
		expect(statements).not.toMatch(/drop (table|column|function|trigger)/i);
	});

	it('limits what is offered and where as the form and the connector do, one offer per business', () => {
		expect(statements).toContain(`char_length(offering) between 1 and ${skillSwapLimits.longestOffering}`);
		expect(statements).toContain(`char_length(area) between 1 and ${skillSwapLimits.longestArea}`);
		expect(statements).toContain('unique (ad_id, organisation_id)');
	});

	it('lets a manager offer only on another business’s open ad', () => {
		expect(statements).toContain('public.can_manage_organisation(organisation_id)');
		expect(statements).toContain('ad.closed_at is null and ad.organisation_id <> skill_swap_offers.organisation_id');
	});
});
