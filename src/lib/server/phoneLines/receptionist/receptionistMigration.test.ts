import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { phoneLineLimits } from '$lib/data/phoneLines/phoneLineLimits';
import { tablesKeptByOrganisation } from '$lib/server/organisationExport/tablesKeptByOrganisation';
import { expectOnlyAdditions } from '$lib/server/testing/migrationExpectations';
import { policiesIn } from '$lib/server/testing/migrationStatements';
import { receptionistsTable } from './receptionistRecord';

const statements = readFileSync('migrations/0517_phone_line_receptionists.sql', 'utf8').replace(/^--.*$/gm, '');

describe("migration 0517, the receptionists on companies' lines", () => {
	it('only adds, and holds the agent id to the length the site checks', () => {
		expectOnlyAdditions(statements);
		expect(statements).toContain(`'^[A-Za-z0-9_-]{1,${phoneLineLimits.longestVoiceAgentId}}$'`);
	});

	it("holds the chatbot to the line's receptionist's own company", () => {
		expect(statements).toContain('references public.business_brain_chatbots (id, organisation_id)');
	});

	it('is read by staff, written by administrators and goes out with the company’s data', () => {
		const [reading, writing] = policiesIn(statements, receptionistsTable);
		expect(statements).toContain(`alter table public.${receptionistsTable} enable row level security;`);
		expect(reading).toContain('for select using (public.is_project_manager())');
		expect(writing).toContain('with check (public.is_administrator())');
		expect(tablesKeptByOrganisation).toContain(receptionistsTable);
	});
});
