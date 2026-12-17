import { beforeEach, describe, expect, it, vi } from 'vitest';
import { noneSent } from '$lib/data/approaches/describeSending';
import { sendDueApproaches } from './sendDueApproaches';
import type { SupabaseClient } from '@supabase/supabase-js';

const fake = vi.hoisted(() => ({
	ready: [] as string[],
	linedUp: new Map<string, string | null>(),
	sendOnByFirm: new Map<string, string>(),
	dailyPace: null as number | null,
	isAutomatic: false,
	sentToday: 0,
	sentTo: [] as string[],
	senders: [] as string[]
}));

const todaysLimit = 25;
const james = 'james';
const administrator = 'administrator';
const supabase = {} as SupabaseClient;
const fridayAtNine = new Date('2026-12-04T09:25:00Z');
const fridayAtFive = new Date('2026-12-04T17:25:00Z');
const fridayEvening = new Date('2026-12-04T19:25:00Z');
const saturdayMorning = new Date('2026-12-05T10:25:00Z');
const fridayAtTwo = new Date('2026-12-04T14:25:00Z');
const mondayAtNine = '2026-12-07T09:00:00Z';
const fridayAtNineSharp = '2026-12-04T09:00:00Z';

vi.mock('./approachSending', () => ({ readApproachSending: async () => ({ isAutomatic: fake.isAutomatic, switchedBy: administrator, switchedAt: null, dailyPace: fake.dailyPace }) }));
vi.mock('./readTodaysSending', () => ({ readTodaysSending: async () => ({ limit: todaysLimit, warmUpWeek: null, sentToday: fake.sentToday }) }));
vi.mock('$lib/server/approachLineUp/lineUpWriter', () => ({ readLinedUp: async () => fake.linedUp, readSendOnDays: async () => fake.sendOnByFirm }));
vi.mock('$lib/server/approachRanking/readReadyOrder', () => ({ readReadyOrder: async () => fake.ready.map((companyNumber) => ({ companyNumber, emailedCompanyNumber: companyNumber, readyRank: null })) }));
vi.mock('./approachWriter', () => ({ readSendableDrafts: async (_supabase: unknown, companyNumbers: string[]) => companyNumbers }));
vi.mock('./sendApproaches', () => ({
	sendApproaches: async (_supabase: unknown, companyNumbers: string[], sender: string) => {
		fake.sentTo.push(...companyNumbers);
		fake.senders.push(sender);
		return { ...noneSent, sent: companyNumbers.length };
	}
}));

const firms = (count: number) => Array.from({ length: count }, (_, index) => `F${index + 1}`);

beforeEach(() => {
	Object.assign(fake, { ready: firms(30), linedUp: new Map(), sendOnByFirm: new Map(), dailyPace: null, isAutomatic: false, sentToday: 0, sentTo: [], senders: [] });
});

describe('the hourly sending of approach emails', () => {
	it('sends nothing when no email is lined up and automatic sending is off', async () => {
		const outcome = await sendDueApproaches(supabase, fridayAtNine);
		expect(fake.sentTo).toEqual([]);
		expect(outcome.note).toContain('Nothing is due');
	});

	it('sends this hour’s share of the lined up emails, in ranked order, in the name of whoever lined them up', async () => {
		fake.linedUp = new Map(['F3', 'F1', 'F9', 'F2', 'F5', 'F4', 'F6', 'F7', 'F8', 'F10'].map((firm) => [firm, james]));
		await sendDueApproaches(supabase, fridayAtNine);
		expect(fake.sentTo).toEqual(['F1', 'F2']);
		expect(fake.senders).toEqual([james]);
	});

	it('sends all that is left of the day in the last hour, never past the day’s limit', async () => {
		fake.linedUp = new Map(firms(30).map((firm) => [firm, james]));
		fake.sentToday = 20;
		await sendDueApproaches(supabase, fridayAtFive);
		expect(fake.sentTo).toEqual(firms(5));
	});

	it('follows the lined up emails with the rest of Ready to send only when automatic sending is on', async () => {
		fake.linedUp = new Map([['F4', james]]);
		fake.isAutomatic = true;
		await sendDueApproaches(supabase, fridayAtNine);
		expect(fake.sentTo).toEqual(['F4', 'F1', 'F2']);
	});

	it('sends nothing in the evening or at the weekend', async () => {
		fake.linedUp = new Map(firms(5).map((firm) => [firm, james]));
		await sendDueApproaches(supabase, fridayEvening);
		await sendDueApproaches(supabase, saturdayMorning);
		expect(fake.sentTo).toEqual([]);
	});

	it('holds an email lined up for a later day, and sends the others lined up', async () => {
		fake.linedUp = new Map(firms(3).map((firm) => [firm, james]));
		fake.sendOnByFirm = new Map([['F1', mondayAtNine]]);
		await sendDueApproaches(supabase, fridayAtFive);
		expect(fake.sentTo).toEqual(['F2', 'F3']);
	});

	it('sends together, in the first sending after it, every email whose day and time have come', async () => {
		fake.linedUp = new Map(firms(5).map((firm) => [firm, james]));
		fake.sendOnByFirm = new Map(firms(5).map((firm) => [firm, fridayAtNineSharp]));
		await sendDueApproaches(supabase, fridayAtNine);
		expect(fake.sentTo).toEqual(firms(5));
	});

	it('keeps to the pace a person set, below the day’s limit', async () => {
		fake.linedUp = new Map(firms(30).map((firm) => [firm, james]));
		fake.sendOnByFirm = new Map(firms(30).map((firm) => [firm, fridayAtNineSharp]));
		fake.dailyPace = 5;
		fake.sentToday = 3;
		await sendDueApproaches(supabase, fridayAtTwo);
		expect(fake.sentTo).toEqual(firms(2));
	});
});
