import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { phoneLineLimits } from '$lib/data/phoneLines/phoneLineLimits';
import { PassOnOutcomes } from '$lib/data/phoneLines/receptionist/passOn';
import { tablesKeptUnderAPhoneLine } from '$lib/server/organisationExport/phoneLineTablesKeptByOrganisation';
import { expectOnlyAdditions, expectReadOnlyUnder } from '$lib/server/testing/migrationExpectations';
import { passOnsTable } from './passOnRecord';

const statements = readFileSync('migrations/0519_phone_line_pass_ons.sql', 'utf8').replace(/^--.*$/gm, '');
const outcomes = Object.values(PassOnOutcomes).map((outcome) => `'${outcome}'`);

describe('migration 0519, the calls receptionists pass on', () => {
	it('only adds, and holds what the door checks', () => {
		expectOnlyAdditions(statements);
		expect(statements).toContain(`char_length(agent_call_id) between 1 and ${phoneLineLimits.longestVoiceAgentId}`);
		expect(statements).toContain(`char_length(person_name) between 1 and ${phoneLineLimits.longestName}`);
		for (const outcome of outcomes) expect(statements).toContain(outcome);
	});

	it('passes one call on once', () => {
		expect(statements).toContain('call_sid text not null unique');
	});

	it("is read by the line's company alone, written by the server alone and goes out with the company's data", () => {
		expectReadOnlyUnder(['is_organisation_member(phone_lines.organisation_id)'], statements, [passOnsTable]);
		expect(tablesKeptUnderAPhoneLine).toContain(passOnsTable);
	});
});
