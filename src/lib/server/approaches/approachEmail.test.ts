import { describe, expect, it } from 'vitest';
import { approachEmailOf } from './approachEmail';
import { approachStates } from '$lib/data/approaches/approachRules';
import type { ProspectApproach } from '$lib/data/approaches/approach';

const token = '6f1c2b8e-1d2a-4c3b-9e8f-0a1b2c3d4e5f';
const approach: ProspectApproach = {
	id: 'approach-1',
	batchId: 'batch-1',
	companyNumber: '01234567',
	firmName: 'Brightwell Joinery Ltd',
	toEmail: 'office@brightwell-joinery.co.uk',
	subject: 'Your quotes',
	body: 'Hello Brightwell,\n\nWe take quoting <off> your team.',
	state: approachStates.drafted,
	draftedAt: '2026-12-01T10:00:00Z',
	draftedBy: null,
	sentAt: null,
	optedOutAt: null,
	optOutToken: token,
	redraftAskedAt: null,
	redraftNote: null,
	paragraphFindings: null,
	coveredCompanyNumbers: []
};

describe('an approach email as it leaves', () => {
	const email = approachEmailOf(approach);

	it('goes to the firm with its own subject, and replies come to consulting', () => {
		expect(email).toMatchObject({ to: approach.toEmail, subject: approach.subject, replyTo: 'consulting@yourbusiness.today' });
		expect(email.from).toBe('Nigel Reilly at Your Business Today <hello@yourbusiness.today>');
	});

	it('goes as plain text alone, with the drafted paragraphs as written and nothing hidden', () => {
		expect(email.html).toBeUndefined();
		expect(email.text).toContain('Hello Brightwell,\n\nWe take quoting <off> your team.');
	});

	it('says who we are and carries a stop line and one-click unsubscribe of its own', () => {
		expect(email.text).toContain('Your Business Today');
		expect(email.text).toContain(`Stop emails from us here and we will not write again: https://yourbusiness.today/approach/stop/${token}`);
		expect(email.headers).toEqual({
			'List-Unsubscribe': `<https://yourbusiness.today/approach/stop/${token}/one-click>`,
			'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click'
		});
	});
});
