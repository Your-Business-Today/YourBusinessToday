import { describe, expect, it } from 'vitest';
import { briefApprovalKinds, type MorningBrief } from './morningBrief';
import { briefHeadings } from './briefHeadings';
import { briefEmailSectionsOf, briefEmailWords } from './briefEmailSections';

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

const money = { cashAtBank: 1234.5, weekOf: '2026-12-14', weekEnds: '2026-12-20', dueIn: [], dueOut: [], totalIn: 150.3, totalOut: 30 };

describe('the brief as the email carries it', () => {
	it('leaves out every part whose module is off, or that the reader may not see', () => {
		expect(briefEmailSectionsOf(everyPartOff)).toEqual([]);
	});

	it('gives the money as plain figures, each linked to the cashflow', () => {
		const [section] = briefEmailSectionsOf({ ...everyPartOff, money });
		expect(section.heading).toBe(briefHeadings.money);
		expect(section.lines.map((line) => line.text)).toEqual([
			'Cash at bank: £1,234.50',
			'Due in this week (14 Dec 2026 to 20 Dec 2026): £150.30',
			'Due out this week (14 Dec 2026 to 20 Dec 2026): £30.00'
		]);
		section.lines.forEach((line) => expect(line.href).toBe('/organisations/organisation/books/cashflow'));
	});

	it('links each approval to the page where it is decided', () => {
		const approval = { kind: briefApprovalKinds.bill, name: 'Acme: paper', href: '/organisations/organisation/books/payables' };
		const [section] = briefEmailSectionsOf({ ...everyPartOff, approvals: [approval] });
		expect(section.lines).toEqual([{ text: 'Bill: Acme: paper', href: approval.href }]);
	});

	it('says when a part holds nothing, still linked to its page', () => {
		const sections = briefEmailSectionsOf({ ...everyPartOff, peopleOff: [], unreadRooms: [] });
		expect(sections.map((section) => section.lines)).toEqual([
			[{ text: briefEmailWords.nobodyOff, href: '/organisations/organisation/staff' }],
			[{ text: briefEmailWords.nothingUnread, href: '/organisations/organisation/chat' }]
		]);
	});

	it('gives the deadlines and the renewals each their own heading, linked to the Deadlines page', () => {
		const sections = briefEmailSectionsOf({ ...everyPartOff, deadlines: { deadlines: [], renewals: [] } });
		expect(sections.map((section) => section.heading)).toEqual([briefHeadings.deadlines, briefHeadings.renewals]);
		expect(sections[0].lines[0].href).toBe('/organisations/organisation/deadlines');
	});
});
