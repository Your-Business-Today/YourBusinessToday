import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { businessProfileLimits as limits } from '$lib/data/businessProfiles/businessProfileLimits';

const migration = readFileSync('migrations/0497_business_profiles.sql', 'utf8');
const statements = migration.replace(/--.*$/gm, '');

describe('the business profile migration holds the same limits as the service', () => {
	it('creates one table of its own and drops nothing', () => {
		const created = [...statements.matchAll(/create table if not exists public\.(\w+)/g)].map((match) => match[1]);
		expect(created).toEqual(['business_profiles']);
		expect(statements).not.toMatch(/drop (table|column|function|trigger)/i);
	});

	it('limits each column as the form and the connector do', () => {
		expect(statements).toContain(`char_length(trading_name) between 1 and ${limits.longestTradingName}`);
		expect(statements).toContain(`char_length(description) <= ${limits.longestDescription}`);
		expect(statements).toContain(`cardinality(skills) between 1 and ${limits.mostSkills}`);
		expect(statements).toContain(`char_length(area_served) between 1 and ${limits.longestAreaServed}`);
		expect(statements).toContain(`travels_miles between ${limits.fewestMilesTravelled} and ${limits.mostMilesTravelled}`);
		expect(statements).toContain(`char_length(contact_email) <= ${limits.longestContactEmail}`);
		expect(statements).toContain(`char_length(contact_phone) <= ${limits.longestContactPhone}`);
		expect(statements).toContain(`char_length(website) <= ${limits.longestWebsite}`);
	});

	it('lets anyone read a published profile and only its managers change it', () => {
		expect(statements).toContain('for select using (is_published or public.can_reach_organisation(organisation_id))');
		expect(statements).toContain('for all using (public.can_manage_organisation(organisation_id))');
	});
});
