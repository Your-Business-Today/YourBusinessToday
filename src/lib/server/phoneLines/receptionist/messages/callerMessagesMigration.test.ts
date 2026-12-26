import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { phoneLineLimits } from '$lib/data/phoneLines/phoneLineLimits';
import { callerMessageKinds, callerMessageLimits } from '$lib/data/phoneLines/receptionist/callerMessage';
import { policiesIn } from '$lib/server/testing/migrationStatements';
import { callerMessagesTable } from './callerMessageRecord';

const statements = readFileSync('migrations/0518_phone_line_messages.sql', 'utf8').replace(/^--.*$/gm, '');
const kindList = Object.values(callerMessageKinds).map((kind) => `'${kind}'`).join(', ');

describe('migration 0518, the messages receptionists take', () => {
	it.each([
		['agent_call_id', `between 1 and ${phoneLineLimits.longestVoiceAgentId}`],
		['asked_for', `<= ${callerMessageLimits.longestAskedFor}`],
		['caller_name', `<= ${callerMessageLimits.longestCallerName}`],
		['caller_company', `<= ${callerMessageLimits.longestCallerCompany}`],
		['callback_number', `<= ${callerMessageLimits.longestCallbackNumber}`],
		['message', `between 1 and ${callerMessageLimits.longestMessage}`]
	])('holds %s to the length the door checks', (column, limit) => {
		expect(statements).toContain(`char_length(${column}) ${limit})`);
	});

	it('holds the kinds the door takes, and loses no data', () => {
		expect(statements).toContain(`kind in (${kindList})`);
		expect(statements).not.toMatch(/drop table|drop column|delete from|truncate/i);
	});

	it("is read by the line's company alone and written by the server alone", () => {
		const policies = policiesIn(statements, callerMessagesTable);
		expect(statements).toContain(`alter table public.${callerMessagesTable} enable row level security;`);
		expect(policies).toHaveLength(1);
		expect(policies[0]).toContain('for select');
		expect(policies[0]).toContain('is_organisation_member(phone_lines.organisation_id)');
	});
});
