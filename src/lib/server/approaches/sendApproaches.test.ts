import { beforeEach, describe, expect, it, vi } from 'vitest';
import { approachStates } from '$lib/data/approaches/approachRules';
import { sendingLimitChoices } from '$lib/data/approaches/sendingWarmUp';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { SupabaseClient } from '@supabase/supabase-js';

const fake = vi.hoisted(() => ({
	drafts: [] as ProspectApproach[],
	sentToday: 0,
	suppressed: new Set<string>(),
	delivery: 'sent' as 'sent' | 'failed' | 'skipped',
	marked: [] as [string, string][],
	emailed: [] as string[],
	texts: [] as string[],
	logged: [] as string[],
	credited: [] as string[]
}));

const todaysLimit = 10;

vi.mock('./readTodaysSending', () => ({ readTodaysSending: async () => ({ limit: todaysLimit, warmUpWeek: 1, sentToday: fake.sentToday }) }));
vi.mock('./approachWriter', () => ({ markApproach: async (_supabase: unknown, id: string, state: string) => fake.marked.push([id, state]) }));
vi.mock('$lib/server/prospectLinks/readLinkGroups', () => ({ readLinkGroups: async () => new Map() }));
vi.mock('$lib/server/register/registerWriter', () => ({ readSuppressedCompanies: async () => fake.suppressed }));
const asCompanies = (numbers: string[]) => new Map(numbers.map((number) => [number, { companyNumber: number, name: `Firm ${number} Ltd` }]));
vi.mock('$lib/server/register/readRegisterCompaniesByNumber', () => ({ readRegisterCompaniesByNumber: async (_supabase: unknown, numbers: string[]) => asCompanies(numbers) }));
vi.mock('$lib/server/email/sendTransactionalEmail', () => ({
	sendTransactionalEmail: async (email: { to: string; text: string }) => {
		fake.emailed.push(email.to);
		fake.texts.push(email.text);
		return fake.delivery;
	}
}));
vi.mock('./recordApproachOnLead', () => ({
	recordApproachOnLead: async (_supabase: unknown, approach: ProspectApproach, _company: unknown, creditedTo: string) => {
		fake.logged.push(approach.companyNumber);
		fake.credited.push(creditedTo);
	}
}));

const { sendApproaches } = await import('./sendApproaches');

const supabase = {} as SupabaseClient;

function draftFor(companyNumber: string): ProspectApproach {
	const draft = { companyNumber, toEmail: `office@firm-${companyNumber}.co.uk`, subject: 'A thought', body: 'Hello.' };
	return { ...draft, id: `approach-${companyNumber}`, batchId: 'batch-1', firmName: '', state: approachStates.drafted, draftedAt: '', draftedBy: null, sentAt: null, optedOutAt: null, optOutToken: 'token', redraftAskedAt: null, redraftNote: null, paragraphFindings: ['none', 'what_they_do'], coveredCompanyNumbers: [] };
}

beforeEach(() => {
	fake.drafts = ['01111111', '02222222', '03333333'].map(draftFor);
	Object.assign(fake, { sentToday: 0, suppressed: new Set(), delivery: 'sent', marked: [], emailed: [], texts: [], logged: [], credited: [] });
});

describe('sending the approaches ready on the Pipeline', () => {
	it('sends every draft, marks it sent and logs it on its lead', async () => {
		const sending = await sendApproaches(supabase, fake.drafts, 'james');
		expect(sending).toMatchObject({ sent: 3, withheld: 0, leftForLater: 0 });
		expect(fake.logged).toEqual(['01111111', '02222222', '03333333']);
	});

	it('credits each email on its lead to whoever drafted it, and to whoever pressed Send only when no drafter is known', async () => {
		fake.drafts = [{ ...draftFor('01111111'), draftedBy: 'james' }, draftFor('02222222')];
		await sendApproaches(supabase, fake.drafts, 'nigel');
		expect(fake.credited).toEqual(['james', 'nigel']);
	});

	it('names the firm from the register in the line on where we read its details, since a draft carries no name', async () => {
		await sendApproaches(supabase, [draftFor('01111111')], 'james');
		expect(fake.texts[0]).toContain('we read Firm 01111111 Ltd’s details on its own website');
	});

	it('never emails a firm that asked to be left alone', async () => {
		fake.suppressed = new Set(['02222222']);
		const sending = await sendApproaches(supabase, fake.drafts, 'james');
		expect(fake.emailed).not.toContain('office@firm-02222222.co.uk');
		expect(fake.marked).toContainEqual(['approach-02222222', approachStates.withheld]);
		expect(sending.withheld).toBe(1);
	});

	it('stops at today\'s limit and leaves the rest ready for another day', async () => {
		fake.sentToday = todaysLimit - 1;
		const sending = await sendApproaches(supabase, fake.drafts, 'james');
		expect(sending).toMatchObject({ sent: 1, leftForLater: 2 });
		expect(fake.emailed).toHaveLength(1);
	});

	it('sends every one ready when a person chose to go over today\'s limit', async () => {
		fake.sentToday = todaysLimit;
		const sending = await sendApproaches(supabase, fake.drafts, 'james', sendingLimitChoices.overridden);
		expect(sending).toMatchObject({ sent: 3, leftForLater: 0 });
	});

	it('leaves every draft as it is when email is not configured', async () => {
		fake.delivery = 'skipped';
		const sending = await sendApproaches(supabase, fake.drafts, 'james');
		expect(sending).toMatchObject({ sent: 0, leftForLater: 3, isEmailUnconfigured: true });
		expect(fake.marked).toEqual([]);
	});

	it('never sends an email written before the research, nor two to one firm', async () => {
		const unresearched = { ...draftFor('04444444'), paragraphFindings: null };
		fake.drafts = [draftFor('01111111'), { ...draftFor('01111111'), id: 'approach-newer' }, unresearched];
		await sendApproaches(supabase, fake.drafts, 'james');
		expect(fake.marked).toEqual([['approach-newer', approachStates.sent]]);
	});
});
