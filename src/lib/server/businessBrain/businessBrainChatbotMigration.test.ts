import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { businessBrainChatbotLimits } from '$lib/data/businessBrainChatbotRules';
import { findDataLoss } from '$lib/server/migrations/migrationDataLoss';
import { managerRule, moduleRule, oldBrainTablePattern } from './businessBrainMigrationRules.fixture';
import { policiesIn, tablesCreatedIn } from '$lib/server/migrations/migrationStatements.fixture';

const migrationFile = 'migrations/0161_business_brain_chatbots.sql';
const migration = readFileSync(migrationFile, 'utf8');
const statements = migration.replace(/--.*$/gm, '');
const { longestName, shortestEmail, longestEmail } = businessBrainChatbotLimits;

describe('the Your Business Brain chatbots migration', () => {
	it('takes away nothing already there', () => {
		expect(findDataLoss(migrationFile, migration)).toEqual([]);
	});

	it('creates the chatbot, its parts and its members in tables of their own, named business_brain', () => {
		expect(tablesCreatedIn(statements)).toEqual(['business_brain_chatbots', 'business_brain_chatbot_parts', 'business_brain_chatbot_members']);
	});

	it('names none of the old Brain or chatbot tables', () => {
		expect(statements.match(oldBrainTablePattern) ?? []).toEqual([]);
	});

	it('puts every table behind the one module rule, and every write behind the manager rule too', () => {
		for (const table of tablesCreatedIn(statements)) {
			expect(statements).toContain(`alter table public.${table} enable row level security;`);
			const policies = policiesIn(statements, table);
			expect(policies.length).toBeGreaterThan(1);
			for (const policy of policies) expect(policy).toContain(moduleRule);
			const writes = policies.filter((policy) => !policy.includes('for select'));
			for (const policy of writes) expect(policy).toContain(managerRule);
		}
	});

	it('deletes nothing: no cascade, and no policy that deletes a row', () => {
		expect(statements).not.toMatch(/on delete cascade/i);
		expect(statements).not.toMatch(/for delete/i);
	});

	it('holds the limits the connector checks', () => {
		expect(statements).toContain(`char_length(name) between 1 and ${longestName}`);
		expect(statements).toContain(`char_length(email) between ${shortestEmail} and ${longestEmail}`);
		expect(statements).toContain('email = lower(email)');
	});
});
