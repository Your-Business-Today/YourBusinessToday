import { describe, expect, it, vi } from 'vitest';
import { splitByCompany, underNoCompany } from './companyGroups';
import type { SupabaseClient } from '@supabase/supabase-js';

const organisationRows = [
	{ projectId: 'ybt', organisationId: 'your-business-today', name: 'Your Business Today' },
	{ projectId: 'entwined', organisationId: 'your-business-today', name: 'Your Business Today' },
	{ projectId: 'pfp-website', organisationId: 'jewel-pfp', name: 'Jewel Passive Fire Protection' },
	{ projectId: 'pfp-portal', organisationId: 'jewel-pfp', name: 'Jewel Passive Fire Protection' }
];

vi.mock('$lib/server/organisations/getOrganisationsOfProjects', () => ({
	getOrganisationsOfProjects: async () =>
		new Map(organisationRows.map((row) => [row.projectId, { id: row.organisationId, name: row.name }]))
}));

const supabase = {} as SupabaseClient;
const everyCompany = { projectIds: ['ybt', 'entwined', 'pfp-website', 'pfp-portal', 'swopt'], organisation: null };

describe('a list asked for with no company named, split company by company', () => {
	it('keeps every project of a company under it, not only the last one read', async () => {
		const groups = await splitByCompany(supabase, everyCompany);
		const projectsByCompany = groups.map(({ organisation, projectIds }) => [organisation?.name, projectIds]);
		expect(projectsByCompany).toEqual([
			['Jewel Passive Fire Protection', ['pfp-website', 'pfp-portal']],
			['Your Business Today', ['ybt', 'entwined']],
			[underNoCompany, ['swopt']]
		]);
	});
});
