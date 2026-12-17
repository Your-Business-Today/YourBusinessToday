import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const sittingDirectors = new Set<string>();
const sentTo: string[] = [];
const keptAsSent: string[] = [];
const organisation = { id: 'organisation', name: 'Harbour Lane Consulting' };
const readers = [
	{ organisationId: organisation.id, accountId: 'director', lastSentOn: null },
	{ organisationId: organisation.id, accountId: 'member', lastSentOn: null },
	{ organisationId: organisation.id, accountId: 'sent-already', lastSentOn: '2026-12-16' }
];

vi.mock('$env/dynamic/private', () => ({ env: {} }));
vi.mock('$lib/server/mcp/resolveAccountStanding', () => ({
	resolveAccountStanding: async (_: unknown, accountId: string) => ({
		accountId,
		email: `${accountId}@example.test`,
		isStaff: false,
		organisationMemberships: [{ organisationId: organisation.id, accountId, isManager: false }]
	})
}));
vi.mock('$lib/server/organisations/getOrganisation', () => ({ getOrganisation: async () => organisation }));
vi.mock('$lib/server/boardroom/isSittingDirector', () => ({
	isSittingDirector: async (_: unknown, holder: { accountId: string }) => sittingDirectors.has(holder.accountId)
}));
vi.mock('./readMorningBrief', () => ({
	readMorningBrief: async () => ({ organisationId: organisation.id, organisationName: organisation.name, today: '2026-12-16', money: null, approvals: null, deadlines: null, peopleOff: null, unreadRooms: null })
}));
vi.mock('$lib/server/email/sendTransactionalEmail', () => ({
	sendTransactionalEmail: async (email: { to: string }) => {
		sentTo.push(email.to);
		return 'sent';
	}
}));
vi.mock('./briefEmailChoice', () => ({
	readBriefEmailReaders: async () => readers,
	recordBriefSent: async (_: unknown, reader: { accountId: string }) => {
		keptAsSent.push(reader.accountId);
	}
}));

const { sendDueMorningBriefs } = await import('./sendDueMorningBriefs');

const supabase = {} as SupabaseClient;
const wednesdayMorning = new Date('2026-12-16T07:10:00Z');

describe('the morning briefs by email', () => {
	beforeEach(() => {
		sittingDirectors.clear();
		sentTo.length = 0;
		keptAsSent.length = 0;
	});

	it('go only to a sitting director who chose one, never to another reader of the brief', async () => {
		sittingDirectors.add('director');
		const sending = await sendDueMorningBriefs(supabase, wednesdayMorning);
		expect(sentTo).toEqual(['director@example.test']);
		expect(sending.sentCount).toBe(1);
	});

	it('stop for a director who stands down', async () => {
		const sending = await sendDueMorningBriefs(supabase, wednesdayMorning);
		expect(sentTo).toEqual([]);
		expect(sending.sentCount).toBe(0);
	});

	it('go once a day: a reader already sent today is left alone', async () => {
		sittingDirectors.add('sent-already');
		await sendDueMorningBriefs(supabase, wednesdayMorning);
		expect(sentTo).toEqual([]);
		expect(keptAsSent).toEqual([]);
	});
});
