import { describe, expect, it } from 'vitest';
import { isAutomaticReply } from './automaticReply';

describe('whether a received email came from a machine', () => {
	it.each([
		['an Auto-Submitted header', { 'Auto-Submitted': 'auto-replied' }, 'Re: Your quotes'],
		['an X-Autoreply mark', { 'X-Autoreply': 'yes' }, 'Re: Your quotes'],
		['Outlook’s suppress mark', { 'X-Auto-Response-Suppress': 'All' }, 'Re: Your quotes'],
		['a bulk precedence', { Precedence: 'bulk' }, 'Re: Your quotes'],
		['an out of office subject', {}, 'Out of Office: back on Monday'],
		['an automatic reply subject', {}, 'Automatic reply: Your quotes']
	])('is automatic with %s', (_case, headers, subject) => {
		expect(isAutomaticReply(headers, subject)).toBe(true);
	});

	it('is a person’s reply when nothing marks it, or when Auto-Submitted says no', () => {
		expect(isAutomaticReply({}, 'Re: Your quotes')).toBe(false);
		expect(isAutomaticReply({ 'auto-submitted': 'no' }, 'Re: Your quotes')).toBe(false);
	});
});
