import { beforeEach, describe, expect, it, vi } from 'vitest';
import { approachStates } from '$lib/data/approaches/approachRules';
import { groupsOf } from '$lib/data/prospectLinks/linkGroups';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { SupabaseClient } from '@supabase/supabase-js';

const craggy = '01111111';
const whiteSpider = '02222222';
const linked = groupsOf([craggy, whiteSpider].map((companyNumber) => ({ companyNumber, groupKey: craggy })));

const kept = vi.hoisted(() => ({ skipped: new Set<string>(), emailedTo: [] as string[], loggedOn: [] as string[] }));

vi.mock('./pictures/pictureWriter', () => ({ readApproachPicture: async () => null }));
vi.mock('./readTodaysSending', () => ({ readTodaysSending: async () => ({ limit: 10, warmUpWeek: 1, sentToday: 0 }) }));
vi.mock('./approachWriter', () => ({ markApproach: async () => undefined }));
vi.mock('$lib/server/prospectLinks/readLinkGroups', () => ({ readLinkGroups: async () => linked }));
vi.mock('$lib/server/register/registerWriter', () => ({ readSuppressedCompanies: async () => kept.skipped }));
vi.mock('$lib/server/register/readRegisterCompaniesByNumber', () => ({
	readRegisterCompaniesByNumber: async (_supabase: unknown, numbers: string[]) => new Map(numbers.map((number) => [number, { companyNumber: number }]))
}));
vi.mock('$lib/server/email/sendTransactionalEmail', () => ({ sendTransactionalEmail: async ({ to }: { to: string }) => (kept.emailedTo.push(to), 'sent') }));
vi.mock('./recordApproachOnLead', () => ({
	recordApproachOnLead: async (_supabase: unknown, _approach: unknown, company: { companyNumber: string }) => kept.loggedOn.push(company.companyNumber)
}));

const { sendApproaches } = await import('./sendApproaches');

const supabase = {} as SupabaseClient;

function emailTo(companyNumber: string, coveredCompanyNumbers: string[]): ProspectApproach {
	const wording = { toEmail: `climb@${companyNumber}.example`, subject: 'Both walls', body: 'Hello.', paragraphFindings: ['none' as const], coveredCompanyNumbers };
	const standing = { state: approachStates.drafted, draftedAt: '', draftedBy: null, sentAt: null, optedOutAt: null, redraftAskedAt: null, redraftNote: null };
	return { ...wording, ...standing, id: `approach-${companyNumber}`, batchId: 'batch-1', firmName: '', companyNumber, optOutToken: 'token' };
}

beforeEach(() => Object.assign(kept, { skipped: new Set(), emailedTo: [], loggedOn: [] }));

describe('sending to firms linked as one business', () => {
	it('sends the one email regarding both and logs it on the lead of each', async () => {
		const sending = await sendApproaches(supabase, [emailTo(craggy, [whiteSpider])], 'james');
		expect(sending.sent).toBe(1);
		expect(kept.emailedTo).toEqual([`climb@${craggy}.example`]);
		expect(kept.loggedOn).toEqual([craggy, whiteSpider]);
	});

	it('never sends an email written for one of them alone', async () => {
		const sending = await sendApproaches(supabase, [emailTo(craggy, []), emailTo(whiteSpider, [])], 'james');
		expect(sending.sent).toBe(0);
		expect(kept.emailedTo).toEqual([]);
	});

	it('sends an email for one alone once the other is skipped', async () => {
		kept.skipped = new Set([whiteSpider]);
		const sending = await sendApproaches(supabase, [emailTo(craggy, [])], 'james');
		expect(sending.sent).toBe(1);
	});
});
