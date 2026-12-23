import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SentEmail } from './resendSentEmails';
import type { SupabaseClient } from '@supabase/supabase-js';

const fake = vi.hoisted(() => ({ isSetUp: true, pages: [] as SentEmail[][], pagesRead: [] as (string | null)[] }));

vi.mock('$lib/server/receivedReplies/inboundEmailSettings', () => ({ inboundEmailSettings: () => (fake.isSetUp ? { webhookSecret: 'secret', receivingKey: 'full-access' } : null) }));
vi.mock('./resendSentEmails', () => ({
	readSentEmailPage: async (_key: string, afterId: string | null) => {
		const { pages, pagesRead } = fake;
		const pageIndex = pagesRead.length;
		pagesRead.push(afterId);
		return { data: pages[pageIndex] ?? [], has_more: pageIndex < pages.length - 1 };
	}
}));

const { keepMessageIds } = await import('./keepMessageIds');

function sentEmail(id: string, to: string, subject: string, createdAt: string): SentEmail {
	return { id, to: [to], from: 'Nigel', subject, created_at: createdAt, message_id: `<${id}@ses>` };
}

const kept = new Map<string, string>();
const unthreadedRows = [
	{ id: 'approach-1', to_email: 'office@brightwell.example', subject: 'Your quotes', sent_at: '2026-12-14T10:00:00Z' },
	{ id: 'approach-2', to_email: 'info@harlow.example', subject: 'Your orders', sent_at: '2026-12-16T10:00:00Z' }
];

function supabaseHolding(rows: typeof unthreadedRows): SupabaseClient {
	const reading = { eq: () => reading, is: () => reading, gte: () => reading, order: async () => ({ data: rows, error: null }) };
	const updating = ({ message_id }: { message_id: string }) => ({
		eq: async (_column: string, id: string) => {
			kept.set(id, message_id);
			return { error: null };
		}
	});
	return { from: () => ({ select: () => reading, update: updating }) } as unknown as SupabaseClient;
}

beforeEach(() => {
	kept.clear();
	Object.assign(fake, { isSetUp: true, pages: [], pagesRead: [] });
});

describe('keeping the Message-ID each approach email left with', () => {
	it('matches by address and subject across pages, never a test copy sent to us', async () => {
		fake.pages = [
			[sentEmail('test', 'consulting@example.com', 'Your quotes', '2026-12-22T10:00:00Z'), sentEmail('harlow', 'Info@Harlow.example', 'Your orders', '2026-12-16T10:00:01Z')],
			[sentEmail('brightwell', 'office@brightwell.example', 'Your quotes', '2026-12-14T10:00:01Z')]
		];
		expect(await keepMessageIds(supabaseHolding(unthreadedRows))).toBe(2);
		expect([...kept]).toEqual([['approach-2', '<harlow@ses>'], ['approach-1', '<brightwell@ses>']]);
		expect(fake.pagesRead).toEqual([null, 'harlow']);
	});

	it('stops reading once the list is older than every email wanted', async () => {
		fake.pages = [[sentEmail('older', 'someone@example.com', 'Welcome', '2026-12-01T10:00:00Z')], []];
		expect(await keepMessageIds(supabaseHolding(unthreadedRows))).toBe(0);
		expect(fake.pagesRead).toHaveLength(1);
	});

	it.each([
		{ why: 'nothing is wanted', isSetUp: true, rows: [] },
		{ why: 'no full access key is set', isSetUp: false, rows: unthreadedRows }
	])('never asks Resend when $why', async ({ isSetUp, rows }) => {
		fake.isSetUp = isSetUp;
		expect(await keepMessageIds(supabaseHolding(rows))).toBe(0);
		expect(fake.pagesRead).toEqual([]);
	});
});
