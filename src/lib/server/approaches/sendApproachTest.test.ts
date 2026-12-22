import { beforeEach, describe, expect, it, vi } from 'vitest';
import { approachStates } from '$lib/data/approaches/approachRules';
import { describeTestSent, sendApproachTest, testRefusals } from './sendApproachTest';
import type { ApproachPicture } from '$lib/data/approaches/approachPicture';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

const fake = vi.hoisted(() => ({
	email: null as ProspectApproach | null,
	picture: null as ApproachPicture | null,
	firmsAddresses: [] as string[],
	delivery: 'sent' as 'sent' | 'failed' | 'skipped',
	emailed: [] as TransactionalEmail[]
}));

vi.mock('./findFirmsEmail', () => ({ findFirmsEmail: async () => fake.email }));
vi.mock('./pictures/pictureWriter', () => ({ readApproachPicture: async () => fake.picture }));
vi.mock('./approachWriter', () => ({ isApproachedAddress: async (_supabase: unknown, address: string) => fake.firmsAddresses.includes(address) }));
vi.mock('$lib/server/register/readRegisterCompaniesByNumber', () => ({
	readRegisterCompaniesByNumber: async () => new Map([['01234567', { name: 'Brightwell Joinery Ltd' }]])
}));
vi.mock('$lib/server/email/sendTransactionalEmail', () => ({
	sendTransactionalEmail: async (email: TransactionalEmail) => {
		fake.emailed.push(email);
		return fake.delivery;
	}
}));

const supabase = {} as SupabaseClient;
const firmsStopToken = '6f1c2b8e-1d2a-4c3b-9e8f-0a1b2c3d4e5f';
const ourAddress = 'nigel@example.com';
const firmsAddress = 'office@brightwell-joinery.co.uk';
const firmsEmail: ProspectApproach = {
	id: 'approach-1',
	batchId: 'batch-1',
	companyNumber: '01234567',
	firmName: '',
	toEmail: firmsAddress,
	subject: 'Your quotes',
	body: 'Hello,\n\nWe take quoting off your team.',
	state: approachStates.sent,
	draftedAt: '',
	draftedBy: null,
	sentAt: null,
	optedOutAt: null,
	optOutToken: firmsStopToken,
	redraftAskedAt: null,
	redraftNote: null,
	paragraphFindings: null,
	coveredCompanyNumbers: []
};

beforeEach(() => {
	Object.assign(fake, { email: firmsEmail, picture: null, firmsAddresses: [firmsAddress], delivery: 'sent', emailed: [] });
});

describe('sending an approach email to ourselves as a test', () => {
	it('sends one copy to our address, from the same sender in the same words', async () => {
		expect(await sendApproachTest(supabase, '01234567', ' Nigel@Example.com ')).toEqual({ said: describeTestSent(ourAddress) });
		expect(fake.emailed).toHaveLength(1);
		expect(fake.emailed[0]).toMatchObject({ to: ourAddress, subject: 'Your quotes', from: 'Nigel Reilly at Your Business Today <hello@yourbusiness.today>' });
		expect(fake.emailed[0].text).toContain('We take quoting off your team.');
		expect(fake.emailed[0].text).toContain('Brightwell Joinery Ltd');
	});

	it('carries the picture the firm would get', async () => {
		fake.picture = { file: '6f1c2b8e-1d2a-4c3b-9e8f-0a1b2c3d4e5f.png', width: 600, words: 'The job board', link: 'https://yourbusiness.today/what-we-have-built' };
		await sendApproachTest(supabase, '01234567', ourAddress);
		expect(fake.emailed[0].html).toContain('The job board');
	});

	it('never carries the firm’s own stop link, so opening the copy stops nobody', async () => {
		await sendApproachTest(supabase, '01234567', ourAddress);
		expect(JSON.stringify(fake.emailed[0])).not.toContain(firmsStopToken);
		expect(fake.emailed[0].headers?.['List-Unsubscribe']).toContain('/one-click');
	});

	it.each([
		{ why: 'an address a firm is written to', address: 'Office@Brightwell-Joinery.co.uk', refusal: testRefusals.firmsAddress },
		{ why: 'text that is no address', address: 'nigel', refusal: 'The address must be an email address' },
		{ why: 'an address too long to keep', address: `${'n'.repeat(330)}@example.com`, refusal: 'The address holds at most' }
	])('refuses $why and sends nothing', async ({ address, refusal }) => {
		expect(await sendApproachTest(supabase, '01234567', address)).toContain(refusal);
		expect(fake.emailed).toEqual([]);
	});

	it('refuses a firm with no email', async () => {
		fake.email = null;
		expect(await sendApproachTest(supabase, '01234567', ourAddress)).toBe(testRefusals.noEmail);
		expect(fake.emailed).toEqual([]);
	});

	it.each([
		{ delivery: 'skipped', answer: testRefusals.notConfigured },
		{ delivery: 'failed', answer: testRefusals.failed }
	])('says so when the email was $delivery', async ({ delivery, answer }) => {
		Object.assign(fake, { delivery });
		expect(await sendApproachTest(supabase, '01234567', ourAddress)).toBe(answer);
	});
});
