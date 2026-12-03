import { companyDetails } from '$lib/data/companyDetails';
import { meetingSlotRules } from './preOnboardingRules';

/** One booked meeting as both diaries hold it: one event, the same for the host and the prospect. */
export type MeetingEvent = {
	invitationId: string;
	title: string;
	startsAt: string;
	place: string;
	description: string;
	host: { name: string; email: string };
	guestEmail: string;
};

const lineBreak = '\r\n';
const minuteInMilliseconds = 60 * 1000;
const textNeedingEscape = /[\;,]/g;
const newLine = /\r?\n/g;
const separatorsAndFractions = /[-:]|\.\d{3}/g;

function icsText(words: string): string {
	return words.replace(textNeedingEscape, (character) => `\\${character}`).replace(newLine, '\\n');
}

function icsMoment(moment: Date): string {
	return moment.toISOString().replace(separatorsAndFractions, '');
}

function endOf(startsAt: string): Date {
	return new Date(new Date(startsAt).getTime() + meetingSlotRules.minutesLong * minuteInMilliseconds);
}

/** The event's own name, so a second sending updates the same event rather than adding another. */
export function meetingEventUid(invitationId: string): string {
	return `meeting-${invitationId}@${companyDetails.websiteHost}`;
}

/** The meeting as an iCalendar request, which the host's and the prospect's calendars both offer to accept. */
export function meetingCalendarInvite(event: MeetingEvent, stampedAt: Date): string {
	const { host } = event;
	const lines = [
		'BEGIN:VCALENDAR',
		'VERSION:2.0',
		`PRODID:-//${companyDetails.tradingName}//Sales meetings//EN`,
		'METHOD:REQUEST',
		'BEGIN:VEVENT',
		`UID:${meetingEventUid(event.invitationId)}`,
		`DTSTAMP:${icsMoment(stampedAt)}`,
		`DTSTART:${icsMoment(new Date(event.startsAt))}`,
		`DTEND:${icsMoment(endOf(event.startsAt))}`,
		`SUMMARY:${icsText(event.title)}`,
		`LOCATION:${icsText(event.place)}`,
		`DESCRIPTION:${icsText(event.description)}`,
		`ORGANIZER;CN=${icsText(host.name)}:mailto:${host.email}`,
		`ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED;CN=${icsText(host.name)}:mailto:${host.email}`,
		`ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:${event.guestEmail}`,
		'STATUS:CONFIRMED',
		'END:VEVENT',
		'END:VCALENDAR'
	];
	return `${lines.join(lineBreak)}${lineBreak}`;
}
