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

	it('keeps the drafted paragraphs, escaped, and carries a stop link of its own', () => {
		expect(email.html).toContain('<p style="margin:0 0 14px;font-size:15px;line-height:1.6;">Hello Brightwell,</p>');
		expect(email.html).toContain('quoting &lt;off&gt; your team');
		expect(email.html).toContain(`https://yourbusiness.today/approach/stop/${token}`);
		expect(email.headers).toEqual({ 'List-Unsubscribe': `<https://yourbusiness.today/approach/stop/${token}>` });
	});
});
