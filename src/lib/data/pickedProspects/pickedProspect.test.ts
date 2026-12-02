import { describe, expect, it } from 'vitest';
import { describeEmailFinding, emailStateOf, emailStates, pickedReason } from './pickedProspect';

const contactPage = 'https://brightwell-joinery.co.uk/contact';
const lookedAt = '2026-12-02T07:00:00Z';

describe('a picked firm', () => {
	it('says why it was picked from the figures it was picked on', () => {
		expect(pickedReason({ cash: 250_000, averageEmployees: 22, accountsMadeUpTo: '2026-03-31' })).toBe('£250k cash at bank and 22 staff on its accounts to 31 Mar 2026.');
	});

	it('shows the email found with its page', () => {
		const finding = { email: 'office@brightwell-joinery.co.uk', emailSourceUrl: contactPage, emailSearchedAt: lookedAt };
		expect(emailStateOf(finding)).toBe(emailStates.found);
		expect(describeEmailFinding(finding)).toBe(`office@brightwell-joinery.co.uk, from ${contactPage}`);
	});

	it('tells a firm looked at with no email apart from one not looked at yet', () => {
		expect(emailStateOf({ email: '', emailSourceUrl: contactPage, emailSearchedAt: lookedAt })).toBe(emailStates.noneFound);
		expect(emailStateOf({ email: '', emailSourceUrl: '', emailSearchedAt: null })).toBe(emailStates.notLookedFor);
	});
});
