import { beforeEach, describe, expect, it, vi } from 'vitest';
import { approachStates } from '$lib/data/approaches/approachRules';
import { followUpStates, type FollowUp } from '$lib/data/followUps/followUp';
import { pipelineStages } from '$lib/data/pipeline/pipelineStages';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

const fake = vi.hoisted(() => ({
	stage: 'sent',
	followUps: [] as FollowUp[],
	suppressed: new Set<string>(),
	sentToday: 0,
	messageId: '<first@eu-west-1.amazonses.com>' as string | null,
	isClaimed: true,
	delivery: 'sent',
	emailed: [] as TransactionalEmail[],
	marked: [] as string[],
	logged: [] as string[]
}));

const approach = {
	id: 'approach-1', companyNumber: '01234567', firmName: '', toEmail: 'office@brightwell.example', subject: 'Your quotes', body: 'Hello,\n\nThe first email.',
	state: approachStates.sent, sentAt: '2026-12-14T10:00:00Z', optOutToken: 'stop-token', coveredCompanyNumbers: ['07654321']
} as unknown as ProspectApproach;

vi.mock('$lib/server/pipeline/findFirmCard', () => ({ findFirmCard: async () => ({ stage: fake.stage, approach, followUps: fake.followUps }) }));
vi.mock('$lib/server/register/registerWriter', () => ({ readSuppressedCompanies: async () => fake.suppressed }));
vi.mock('$lib/server/approaches/readTodaysSending', () => ({ readTodaysSending: async () => ({ limit: 20, warmUpWeek: 3, sentToday: fake.sentToday }) }));
vi.mock('./keepMessageIds', () => ({ findMessageId: async () => fake.messageId }));
vi.mock('./followUpWriter', () => ({ claimFollowUp: async () => fake.isClaimed, markFollowUp: async (_supabase: unknown, _id: string, state: string) => fake.marked.push(state) }));
vi.mock('$lib/server/register/readRegisterCompaniesByNumber', () => ({ readRegisterCompaniesByNumber: async (_supabase: unknown, numbers: string[]) => new Map(numbers.map((companyNumber) => [companyNumber, { companyNumber, name: `Firm ${companyNumber}` }])) }));
vi.mock('$lib/server/approaches/recordApproachOnLead', () => ({ recordApproachOnLead: async (_supabase: unknown, _approach: unknown, company: { companyNumber: string }) => fake.logged.push(company.companyNumber) }));
vi.mock('$lib/server/email/sendTransactionalEmail', () => ({
	sendTransactionalEmail: async (email: TransactionalEmail) => {
		fake.emailed.push(email);
		return fake.delivery;
	}
}));

const { followUpRefusals, sendFollowUp } = await import('./sendFollowUp');
const { notAtSent } = await import('./findFollowedUpFirm');

const written: FollowUp = { id: 'follow-up-1', body: 'Hello,\n\nOne new thing.', state: followUpStates.drafted, draftedAt: '2026-12-20T09:00:00Z', sentAt: null };
const send = (now = '2026-12-22T10:00:00Z') => sendFollowUp({} as SupabaseClient, '01234567', 'nigel', new Date(now));

beforeEach(() => {
	Object.assign(fake, { stage: pipelineStages.sent, followUps: [written], suppressed: new Set(), sentToday: 0, messageId: '<first@eu-west-1.amazonses.com>', isClaimed: true, delivery: 'sent', emailed: [], marked: [], logged: [] });
});

describe('sending a follow-up', () => {
	it('answers the first email in its thread, with its footer and the firm’s own stop link', async () => {
		expect(await send()).toHaveProperty('said');
		const [email] = fake.emailed;
		expect(email).toMatchObject({ to: 'office@brightwell.example', subject: 'Re: Your quotes', headers: { 'In-Reply-To': fake.messageId, References: fake.messageId } });
		expect(email.headers?.['List-Unsubscribe']).toContain('stop-token');
		expect(email.text).toContain('One new thing.');
		expect(email.text).toContain('Firm 01234567');
		expect(email.text).not.toContain('The first email.');
	});

	it('is marked sent and logged on the lead of every firm the email was regarding', async () => {
		await send();
		expect(fake.marked).toEqual([followUpStates.sent]);
		expect(fake.logged).toEqual(['01234567', '07654321']);
	});

	it.each([
		{ why: 'the firm has replied', change: { stage: pipelineStages.replied }, refusal: notAtSent },
		{ why: 'a firm it was regarding asked us to stop', change: { suppressed: new Set(['07654321']) }, refusal: notAtSent },
		{ why: 'nothing is written', change: { followUps: [] }, refusal: followUpRefusals.nothingWritten },
		{ why: 'the day’s limit is reached', change: { sentToday: 20 }, refusal: followUpRefusals.noRoom },
		{ why: 'the first email cannot be found', change: { messageId: null }, refusal: followUpRefusals.noThread },
		{ why: 'another press has it', change: { isClaimed: false }, refusal: followUpRefusals.alreadyGoing }
	])('sends nothing when $why', async ({ change, refusal }) => {
		Object.assign(fake, change);
		expect(await send()).toBe(refusal);
		expect(fake.emailed).toEqual([]);
	});

	it('sends nothing within four days of the last email', async () => {
		expect(await send('2026-12-16T10:00:00Z')).toContain('waits at least 4 days');
		expect(fake.emailed).toEqual([]);
	});

	it('keeps one that could not go, to try again', async () => {
		fake.delivery = 'failed';
		expect(await send()).toBe(followUpRefusals.failed);
		expect(fake.marked).toEqual([followUpStates.failed]);
		expect(fake.logged).toEqual([]);
	});
});
