import { describe, expect, it } from 'vitest';
import { briefApprovalKinds, type MorningBrief } from '$lib/data/morningBrief/morningBrief';
import { briefHeadings } from '$lib/data/morningBrief/briefHeadings';
import { describeMorningBrief } from './describeMorningBrief';

const origin = 'https://ybt.example';

const everyPartOff: MorningBrief = {
	organisationId: 'organisation',
	organisationName: 'Harbour Lane Consulting',
	today: '2026-12-16',
	money: null,
	approvals: null,
	deadlines: null,
	peopleOff: null,
	unreadRooms: null
};

describe('the brief as the connector gives it', () => {
	it('leaves out every part whose module is off', () => {
		const reading = describeMorningBrief(everyPartOff, origin);
		const headings = Object.values(briefHeadings).filter((heading) => heading !== briefHeadings.title);
		headings.forEach((heading) => expect(reading).not.toContain(`## ${heading}`));
	});

	it('gives each part that is on, saying when it holds nothing', () => {
		const approval = { kind: briefApprovalKinds.bill, name: 'Acme: paper', href: '/organisations/organisation/books/payables' };
		const brief = { ...everyPartOff, approvals: [approval], peopleOff: [] };
		const reading = describeMorningBrief(brief, origin);
		expect(reading).toContain(`- Bill: Acme: paper (${origin}/organisations/organisation/books/payables)`);
		expect(reading).toContain(`## ${briefHeadings.peopleOff}\n- Nothing.`);
	});

	it('shows the money in pounds and pence', () => {
		const money = { cashAtBank: 1234.5, weekOf: '2026-12-14', weekEnds: '2026-12-20', dueIn: [], dueOut: [], totalIn: 0, totalOut: 0 };
		const reading = describeMorningBrief({ ...everyPartOff, money }, origin);
		expect(reading).toContain('- Cash at bank: £1,234.50');
	});
});
