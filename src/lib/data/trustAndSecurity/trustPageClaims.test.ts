import { describe, expect, it } from 'vitest';
import { trustAndSecurityPageFor } from './trustAndSecurityPage';

const page = trustAndSecurityPageFor(new Map(), []);
const wording = page.sections.flatMap((section) => [...section.paragraphs, ...(section.listItems ?? [])]).join('\n');

const claimsThatWereWrong = [
	{ claim: /Nothing is sent, paid or posted/, because: 'messages a client has switched on send by themselves' },
	{ claim: /own Azure subscription|subscription is for that business alone|subscription that runs your portal alone/, because: 'the Jewel portals share one subscription' },
	{ claim: /access is removed on the day/, because: 'it ends when a manager removes the person' },
	{ claim: /hosted in London/, because: 'some supplier support and logs are handled outside the UK' },
	{ claim: /backups expire after that/, because: 'monthly copies are kept for 12 months' },
	{ claim: /The same list is Annex C/, because: 'the page names providers Annex C does not' },
	{ claim: /emails your portal and yourbusiness\.today send/, because: 'the portals send through Azure, not Resend' },
	{ claim: /only through a person’s own Claude/, because: 'scheduled jobs in a client’s office use Claude too' },
	{ claim: /Phone number/, because: 'YBT has no number of its own yet' }
];

const providersNamed = ['Microsoft Azure', 'Supabase', 'Vercel', 'Anthropic', 'Resend', 'Vapi', 'Twilio', 'GitHub', 'Google'];

describe('what the trust and security page claims (Jeremy, 23 Dec 2026)', () => {
	it.each(claimsThatWereWrong)('never says $claim, since $because', ({ claim }) => {
		expect(wording).not.toMatch(claim);
	});

	it.each(providersNamed)('names %s among the providers', (provider) => {
		const providers = page.sections.find((section) => section.heading === 'Who handles your data for us');
		expect(providers?.listItems?.some((item) => item.startsWith(`${provider}:`))).toBe(true);
	});

	it('says how a client ends every connection', () => {
		const connections = page.sections.find((section) => section.heading === 'Connections to other systems');
		for (const connection of connections?.listItems ?? []) expect(connection).toContain('You end it');
	});
});
