import { describe, expect, it } from 'vitest';
import { emailOpenLabel, emailOpenLink, isKeptByYbt } from './ybtKeptMailbox';

const companyAddress = 'harbour-lane@mail.yourbusiness.today';
const emailId = '64646464-6464-4464-8464-000000000001';

describe('where a filed email opens', () => {
	it('opens mail to a company address in its Inbox, and any other mailbox in Gmail', () => {
		expect(isKeptByYbt(companyAddress)).toBe(true);
		expect(isKeptByYbt('office@harbourlane.example')).toBe(false);
		expect(emailOpenLink({ mailbox: companyAddress, threadId: emailId })).toBe(`https://portal.yourbusiness.today/company-mail/${emailId}`);
		expect(emailOpenLabel({ mailbox: companyAddress, threadId: emailId })).toBe('Open in the Inbox');
		expect(emailOpenLink({ mailbox: 'office@harbourlane.example', threadId: 't-1' })).toContain('https://mail.google.com/');
	});
});
