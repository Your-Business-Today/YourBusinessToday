import { describe, expect, it, vi } from 'vitest';
import { approachStates } from '$lib/data/approaches/approachRules';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { SupabaseClient } from '@supabase/supabase-js';

const sentTexts = vi.hoisted(() => [] as string[]);

vi.mock('./pictures/pictureWriter', () => ({ readApproachPicture: async () => null }));
vi.mock('./readTodaysSending', () => ({ readTodaysSending: async () => ({ limit: 10, warmUpWeek: 1, sentToday: 0 }) }));
vi.mock('./approachWriter', () => ({ markApproach: async () => undefined }));
vi.mock('./recordApproachOnLead', () => ({ recordApproachOnLead: async () => undefined }));
vi.mock('$lib/server/prospectLinks/readLinkGroups', () => ({ readLinkGroups: async () => new Map() }));
vi.mock('$lib/server/register/registerWriter', () => ({ readSuppressedCompanies: async () => new Set() }));
const asCompanies = (numbers: string[]) => new Map(numbers.map((number) => [number, { companyNumber: number, name: `Firm ${number} Ltd` }]));
vi.mock('$lib/server/register/readRegisterCompaniesByNumber', () => ({ readRegisterCompaniesByNumber: async (_supabase: unknown, numbers: string[]) => asCompanies(numbers) }));
vi.mock('$lib/server/email/sendTransactionalEmail', () => ({
	sendTransactionalEmail: async (email: { text: string }) => {
		sentTexts.push(email.text);
		return 'sent';
	}
}));

const { sendApproaches } = await import('./sendApproaches');

const draft: ProspectApproach = {
	companyNumber: '01111111',
	toEmail: 'office@firm-01111111.co.uk',
	subject: 'A thought',
	body: 'Hello.',
	id: 'approach-01111111',
	batchId: 'batch-1',
	firmName: '',
	state: approachStates.drafted,
	draftedAt: '',
	draftedBy: null,
	sentAt: null,
	optedOutAt: null,
	optOutToken: 'token',
	redraftAskedAt: null,
	redraftNote: null,
	paragraphFindings: ['what_they_do'],
	coveredCompanyNumbers: []
};

describe('the firm an approach email names in its footer', () => {
	it('is the register’s name for it, since a draft as it is read carries no name', async () => {
		await sendApproaches({} as SupabaseClient, [draft], 'james');
		expect(sentTexts[0]).toContain('we read Firm 01111111 Ltd’s details on its own website');
	});
});
