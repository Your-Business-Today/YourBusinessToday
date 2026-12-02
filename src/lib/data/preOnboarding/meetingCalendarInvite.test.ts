import { describe, expect, it } from 'vitest';
import { meetingCalendarInvite } from './meetingCalendarInvite';

const event = {
	invitationId: '6f1c1c4e-0000-4000-8000-000000000001',
	title: 'Your Business Today and Lazerbeam Ltd',
	startsAt: '2026-12-04T10:00:00.000Z',
	place: 'Video call',
	description: 'Answers, hours; and pounds',
	host: { name: 'Nigel Reilly', email: 'nigel@example.com' },
	guestEmail: 'owner@example.com'
};

describe('the meeting calendar invite', () => {
	const invite = meetingCalendarInvite(event, new Date('2026-12-02T20:00:00.000Z'));

	it('asks both diaries to hold one hour from the booked time', () => {
		expect(invite).toContain('METHOD:REQUEST');
		expect(invite).toContain('DTSTART:20261204T100000Z');
		expect(invite).toContain('DTEND:20261204T110000Z');
	});

	it('names the host as organiser and the prospect as a guest who answers', () => {
		expect(invite).toContain('ORGANIZER;CN=Nigel Reilly:mailto:nigel@example.com');
		expect(invite).toContain('RSVP=TRUE:mailto:owner@example.com');
	});

	it('escapes the characters a calendar would read as separators', () => {
		expect(invite).toContain('DESCRIPTION:Answers\\, hours\\; and pounds');
	});

	it('keeps one event per booking, so sending it again updates it', () => {
		expect(invite).toContain(`UID:meeting-${event.invitationId}@yourbusiness.today`);
	});
});
