import { describe, expect, it } from 'vitest';
import type { MorningBrief } from '$lib/data/morningBrief/morningBrief';
import { briefEmailOf } from './briefEmail';

const brief: MorningBrief = {
	organisationId: 'organisation',
	organisationName: 'Harbour Lane <Consulting>',
	today: '2026-12-16',
	money: { cashAtBank: 1234.5, weekOf: '2026-12-14', weekEnds: '2026-12-20', dueIn: [], dueOut: [], totalIn: 0, totalOut: 0 },
	approvals: null,
	deadlines: null,
	peopleOff: null,
	unreadRooms: [{ roomId: 'room', name: 'Office', unreadCount: 3, href: '/organisations/organisation/chat/room' }]
};

describe('the morning brief email', () => {
	const email = briefEmailOf(brief, { to: 'director@example.com', siteOrigin: 'https://ybt.example' });

	it('goes to the reader, naming the company and the day', () => {
		expect(email.to).toBe('director@example.com');
		expect(email.subject).toBe('Morning brief for Harbour Lane <Consulting>, 16 Dec 2026');
	});

	it('links each plain figure to its page on the site', () => {
		expect(email.html).toContain('<a href="https://ybt.example/organisations/organisation/books/cashflow" style="color:#1a5fb4;">Cash at bank: £1,234.50</a>');
		expect(email.text).toContain('- Office: 3 unread: https://ybt.example/organisations/organisation/chat/room');
	});

	it('leaves out the parts that are not in the brief', () => {
		expect(email.text).not.toContain('Approvals waiting');
		expect(email.text).not.toContain('Who is off today');
	});

	it('escapes what the records hold, and says how to stop it', () => {
		expect(email.html).toContain('Harbour Lane &lt;Consulting&gt;');
		expect(email.text).toContain('https://ybt.example/organisations/organisation/brief');
	});
});
