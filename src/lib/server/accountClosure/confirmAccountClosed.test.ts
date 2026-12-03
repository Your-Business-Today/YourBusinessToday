import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const sent = vi.hoisted(() => ({ emails: [] as Record<string, unknown>[], delivery: 'sent', rows: [] as Record<string, unknown>[] }));

vi.mock('$lib/server/email/sendTransactionalEmail', () => ({
	sendTransactionalEmail: async (email: Record<string, unknown>) => (sent.emails.push(email), sent.delivery)
}));

const { confirmAccountClosed } = await import('./confirmAccountClosed');

const sentLog = { from: () => ({ insert: (row: Record<string, unknown>) => (sent.rows.push(row), Promise.resolve({ error: null })) }) } as unknown as SupabaseClient;

const jo = { id: 'account-jo', name: 'Jo Prentice', email: 'jo@prentice.example', isManager: true, since: '2026-01-01' };
const sam = { id: 'account-sam', name: 'Sam Carter', email: 'sam@prentice.example', isManager: false, since: '2026-02-01' };
const kim = { id: 'account-kim', name: 'Kim Shah', email: 'kim@prentice.example', isManager: false, since: '2026-03-01' };
const closure = { organisation: { id: 'org-prentice', name: 'Prentice Builders' }, closed: sam, membersBefore: [jo, sam, kim], closedBy: 'account-jo' };

describe('confirming to a client that one of its people’s accounts closed', () => {
	const { emails, rows } = sent;

	beforeEach(() => {
		emails.length = 0;
		rows.length = 0;
		sent.delivery = 'sent';
	});

	it('emails each manager, with a copy to consulting@, and keeps it in the organisation’s sent log', async () => {
		const answer = await confirmAccountClosed(sentLog, closure);
		expect(answer).toBe('A confirmation went to Jo Prentice.');
		expect(sent.emails).toMatchObject([{ to: jo.email, bcc: 'consulting@yourbusiness.today' }]);
		expect(sent.rows).toMatchObject([{ organisation_id: 'org-prentice', closed_name: 'Sam Carter', recipient_email: jo.email, delivery: 'sent' }]);
	});

	it('tells nobody who is not a manager, nor the manager whose own account closed', async () => {
		const answer = await confirmAccountClosed(sentLog, { ...closure, closed: jo });
		expect(sent.emails).toEqual([]);
		expect(answer).toContain('no confirmation was sent');
	});

	it('keeps an email that could not be sent in the sent log, saying so', async () => {
		sent.delivery = 'failed';
		const answer = await confirmAccountClosed(sentLog, closure);
		expect(sent.rows).toMatchObject([{ delivery: 'failed' }]);
		expect(answer).toContain('could not be sent');
	});

	it('refuses a name too long for its column, naming the field and its limit', async () => {
		const longName = { ...sam, name: 'S'.repeat(201) };
		const answer = await confirmAccountClosed(sentLog, { ...closure, closed: longName });
		expect(answer).toContain('closed_name must be 1 to 200 characters.');
		expect(sent.emails).toEqual([]);
	});
});
