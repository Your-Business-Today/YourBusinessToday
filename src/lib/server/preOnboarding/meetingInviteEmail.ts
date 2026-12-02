import { companyDetails } from '$lib/data/companyDetails';
import { describeMeetingTime } from '$lib/data/preOnboarding/meetingSlots';
import { escapeHtml } from '$lib/data/escapeHtml';
import { meetingCalendarInvite, type MeetingEvent } from '$lib/data/preOnboarding/meetingCalendarInvite';
import { salesMeetingHost } from '$lib/data/preOnboarding/salesMeetingHost';
import type { BookedMeeting } from './bookedMeeting';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

const paragraphStyle = 'margin:0 0 14px;font-size:15px;line-height:1.6;';
const inviteFileName = 'meeting.ics';
const base64 = 'base64';

/** The screen Nigel shows in the meeting, for staff only: the firm's answers worked into hours and pounds. */
export function meetingScreenAddress(invitationId: string): string {
	return `${companyDetails.websiteUrl}/clients/meetings/${invitationId}`;
}

function nameOf(meeting: BookedMeeting): string {
	return meeting.firmName === '' ? meeting.toEmail : meeting.firmName;
}

function placeOf(meeting: BookedMeeting): string {
	const isVideoCall = meeting.meetingPlace === 'video_call';
	if (isVideoCall) return `Video call: ${salesMeetingHost.name} sends the link to join before the meeting`;
	return `At ${nameOf(meeting)}'s premises`;
}

function eventOf(meeting: BookedMeeting): MeetingEvent {
	const description = `A first conversation about how ${nameOf(meeting)} runs today, and what automating the office work could give back in hours and pounds.`;
	const title = `${companyDetails.tradingName} and ${nameOf(meeting)}`;
	return { invitationId: meeting.id, title, startsAt: meeting.meetingAt, place: placeOf(meeting), description, host: salesMeetingHost, guestEmail: meeting.toEmail };
}

function paragraphs(lines: string[]): string {
	return lines.map((line) => `<p style="${paragraphStyle}">${escapeHtml(line)}</p>`).join('');
}

function withInvite(meeting: BookedMeeting, email: Omit<TransactionalEmail, 'attachments'>): TransactionalEmail {
	const invite = meetingCalendarInvite(eventOf(meeting), new Date());
	return { ...email, attachments: [{ filename: inviteFileName, content: Buffer.from(invite).toString(base64) }] };
}

/** The prospect's copy: the time and place they chose, as an invite their calendar can accept. */
export function guestInviteEmailOf(meeting: BookedMeeting): TransactionalEmail {
	const when = describeMeetingTime(meeting.meetingAt);
	const lines = [`Thank you for your answers. Your meeting with ${salesMeetingHost.name} is booked for ${when}.`, `Where: ${placeOf(meeting)}.`, 'The invite is attached, so it can go straight into your calendar.', `Thank you, ${companyDetails.tradingName}.`];
	return withInvite(meeting, { to: meeting.toEmail, subject: `Booked: ${when} with ${companyDetails.tradingName}`, html: paragraphs(lines), replyTo: companyDetails.consultingEmail });
}

/** Nigel's copy: the invite for his diary, with the link to the screen he shows, which opens on their answers. */
export function hostInviteEmailOf(meeting: BookedMeeting): TransactionalEmail {
	const when = describeMeetingTime(meeting.meetingAt);
	const screen = meetingScreenAddress(meeting.id);
	const lines = [`${nameOf(meeting)} booked a meeting for ${when}.`, `Where: ${placeOf(meeting)}.`, `They said when replying: ${meeting.replySummary}`];
	const link = `<p style="${paragraphStyle}"><a href="${screen}">Open their savings screen</a>, worked out from their answers.</p>`;
	return withInvite(meeting, { to: salesMeetingHost.email, subject: `Meeting booked: ${nameOf(meeting)}, ${when}`, html: `${paragraphs(lines)}${link}`, replyTo: meeting.toEmail });
}
