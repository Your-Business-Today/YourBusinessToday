import type { SupabaseClient } from '@supabase/supabase-js';
import { describe, expect, it } from 'vitest';
import { findMessageRecipient } from './findMessageRecipient';

const receptionist = { lineId: 'line', organisationId: 'company', chatbotId: 'chatbot', agentId: 'agent', isAnswering: true };
const putThroughs = [{ name: 'Dana Hughes', account_id: 'dana' }, { name: 'Old Hand', account_id: 'left' }, { name: 'Office phone', account_id: null }];
const people = [{ account_id: 'sam', is_manager: false }, { account_id: 'first-manager', is_manager: true }, { account_id: 'dana', is_manager: true }];

function serviceHolding(members: object[]): SupabaseClient {
	const answers: Record<string, object[]> = { phone_line_put_throughs: putThroughs, organisation_members: members };
	const from = (table: string) => {
		const answer = Object.assign(Promise.resolve({ data: answers[table], error: null }), { order: async () => ({ data: answers[table], error: null }) });
		return { select: () => ({ eq: () => answer }) };
	};
	return { from } as unknown as SupabaseClient;
}

describe('whose a message is', () => {
	it.each([
		['the person asked for, however their name is cased', 'dana hughes', 'dana'],
		['the first manager when the person has left the company', 'Old Hand', 'first-manager'],
		['the first manager when the one asked for holds no account', 'Office phone', 'first-manager'],
		['the first manager when nobody was asked for', '', 'first-manager']
	])('is %s', async (_, askedFor, recipient) => {
		expect(await findMessageRecipient(serviceHolding(people), receptionist, askedFor)).toBe(recipient);
	});

	it('is nobody when the company has no manager', async () => {
		expect(await findMessageRecipient(serviceHolding([]), receptionist, '')).toBeNull();
	});
});
