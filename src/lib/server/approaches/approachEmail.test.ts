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

	it('asks for replies at the address the site receives, once it is given one', () => {
		expect(approachEmailOf(approach, 'consulting@reply.yourbusiness.today').replyTo).toBe('consulting@reply.yourbusiness.today');
	});

	it('goes as plain text alone, with the drafted paragraphs as written and nothing hidden', () => {
		expect(email.html).toBeUndefined();
		expect(email.text).toContain('Hello Brightwell,\n\nWe take quoting <off> your team.');
	});

	it('goes as a page beside the same plain text when it carries a picture, the picture above the sign-off', () => {
		const picture = { file: `${token}.gif`, width: 1000, words: 'A job & its quote', link: 'https://yourbusiness.today/what-we-have-built' };
		const signed = { ...approach, body: `${approach.body}\n\nNigel Reilly\nYour Business Today` };
		const pictured = approachEmailOf(signed, undefined, picture);
		expect(pictured.text).toContain('your team.\n\nA job & its quote\nhttps://yourbusiness.today/what-we-have-built\n\nNigel Reilly\nYour Business Today');
		expect(pictured.html).toContain(`<img src="https://yourbusiness.today/approach/picture/${token}.gif" width="600" alt="A job &amp; its quote"`);
		expect(pictured.html).toContain('We take quoting &lt;off&gt; your team.');
		expect(pictured.html?.match(/<img/g)).toHaveLength(1);
		expect(pictured.html).toContain('<a href="https://yourbusiness.today/privacy">https://yourbusiness.today/privacy</a><br>Your Business Today Ltd');
		expect(pictured.html).toContain(`<a href="https://yourbusiness.today/approach/stop/${token}">https://yourbusiness.today/approach/stop/${token}</a></p>`);
	});

	it('says who we are and carries a stop line and one-click unsubscribe of its own', () => {
		expect(email.text).toContain('Your Business Today');
		expect(email.text).toContain(`Stop emails from us here and we will not write again: https://yourbusiness.today/approach/stop/${token}`);
		expect(email.headers).toEqual({
			'List-Unsubscribe': `<https://yourbusiness.today/approach/stop/${token}/one-click>`,
			'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click'
		});
	});

	it('says where we got the firm’s details, what we hold and where to read how we use them and object', () => {
		expect(email.text).toContain(
			'Why this email: we read Brightwell Joinery Ltd’s details on its own website and at Companies House, and we hold this business email address and what those public pages say. How we use them, and your right to object: https://yourbusiness.today/privacy'
		);
	});

	it('ends with why, who we are and the stop line, in that order, after the drafted words', () => {
		const footer = (email.text ?? '').split('\n\n--\n\n')[1];
		const [why, whoWeAre, stop] = footer.split('\n');
		expect(why).toMatch(/^Why this email:/);
		expect(whoWeAre).toBe('Your Business Today Ltd, registered in England and Wales, number 17329446, 8 Eastleigh Close, Sutton, England, SM2 6QY.');
		expect(stop).toMatch(/^Not for you\? Stop emails from us here/);
	});
});
