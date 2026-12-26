import { describe, expect, it } from 'vitest';
import { rewriteApproachClose } from './rewriteApproachClose';
import type { SupabaseClient } from '@supabase/supabase-js';

type Row = { subject: string; body: string; lined_up_at: string | null; lined_up_by: string | null };

const james = 'james';
const linedUpToday = '2026-12-08T17:10:00Z';
const speaker = { accountId: 'claude', postedVia: 'claude' as const };
const opening = "Hi Faye,\n\nI'm Nigel from Your Business Today.\n\nAn AI-first business costs less to run.";
const signOff = 'Nigel Reilly\nYour Business Today';
const softClose = 'I would love to talk about it. If that interests you, just reply to this email.';
const whatChanged = 'The close invites a reply instead of asking to come over.';

/** One email waiting to go, whose trigger stands it down when its words change, as migration 0321's does. */
function emailOf(row: Row) {
	let selected: (keyof Row)[] = [];
	const query = {
		select: (columns: string) => {
			selected = columns.split(', ') as (keyof Row)[];
			return query;
		},
		eq: () => query,
		in: () => query,
		not: () => query,
		insert: () => query,
		maybeSingle: async () => ({ data: Object.fromEntries(selected.map((column) => [column, row[column]])), error: null }),
		update: (change: Partial<Row>) => {
			const isRewritten = change.body !== undefined && change.body !== row.body;
			Object.assign(row, change, isRewritten ? { lined_up_at: null, lined_up_by: null } : {});
			return query;
		},
		then: (resolve: (result: { error: null }) => void) => resolve({ error: null })
	};
	return { from: () => query } as unknown as SupabaseClient;
}

describe('rewriting only the close of an email waiting to go', () => {
	it('keeps a lined up email lined up, every other word as it was', async () => {
		const row: Row = { subject: 'Making Glenmore House AI-first', body: `${opening}\n\nCould I come over next week?\n\n${signOff}`, lined_up_at: linedUpToday, lined_up_by: james };
		const { said } = await rewriteApproachClose(emailOf(row), { approachId: 'approach', close: softClose, whatChanged }, speaker);
		expect(said).toContain('stays lined up');
		expect(row).toMatchObject({ body: `${opening}\n\n${softClose}\n\n${signOff}`, lined_up_at: linedUpToday, lined_up_by: james });
	});

	it('lets the close the person asked for offer a day to meet', async () => {
		const body = `${opening}\n\nI would love to talk.\n\n${signOff}`;
		const row: Row = { subject: 'Making Glenmore House AI-first', body, lined_up_at: linedUpToday, lined_up_by: james };
		const close = 'Could I come over next Friday?';
		const { said } = await rewriteApproachClose(emailOf(row), { approachId: 'approach', close, whatChanged }, speaker);
		expect(said).not.toContain('visit or meet');
		expect(row.body).toBe(`${opening}\n\n${close}\n\n${signOff}`);
	});

	it('refuses a close the style still forbids, and changes nothing', async () => {
		const body = `${opening}\n\nI would love to talk.\n\n${signOff}`;
		const row: Row = { subject: 'Making Glenmore House AI-first', body, lined_up_at: linedUpToday, lined_up_by: james };
		const { said } = await rewriteApproachClose(emailOf(row), { approachId: 'approach', close: 'Congratulations on the award.', whatChanged }, speaker);
		expect(said).toContain('congratulates');
		expect(row.body).toBe(body);
	});

	it('refuses a close that makes the email longer than it can be, and changes nothing', async () => {
		const body = `${opening}\n\nI would love to talk.\n\n${signOff}`;
		const row: Row = { subject: 'Making Glenmore House AI-first', body, lined_up_at: linedUpToday, lined_up_by: james };
		const close = 'Reply to this email. '.repeat(300);
		const { said } = await rewriteApproachClose(emailOf(row), { approachId: 'approach', close, whatChanged }, speaker);
		expect(said).toContain('longer than 5000 characters');
		expect(row.body).toBe(body);
	});
});
