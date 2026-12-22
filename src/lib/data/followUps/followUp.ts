import { daysBetween } from '../days';
import { formatBritishDate } from '../britishDate';
import { ukClockAt } from '../ukClock';

/** Where one follow-up has got to. Sending is claimed before it leaves, so two presses never send it twice. */
export const followUpStates = { drafted: 'drafted', sending: 'sending', sent: 'sent', failed: 'failed' } as const;

export type FollowUpState = (typeof followUpStates)[keyof typeof followUpStates];

/** One follow-up to a firm's approach email: its words alone, since it answers the first email under its subject. */
export type FollowUp = { id: string; body: string; state: FollowUpState; draftedAt: string; sentAt: string | null };

/** A firm is followed up three times at most, and never sooner than four days after the last email it had from us. */
export const followUpLimits = { mostToAFirm: 3, fewestDaysApart: 4 } as const;

const replyOpening = 'Re: ';

/** The first email's subject as a reply carries it, which mail programs need to show the two as one conversation. */
export function followUpSubject(firstSubject: string): string {
	return firstSubject.startsWith(replyOpening) ? firstSubject : `${replyOpening}${firstSubject}`;
}

export function sentFollowUps(followUps: FollowUp[]): FollowUp[] {
	return followUps.filter(({ state }) => state === followUpStates.sent);
}

/** The follow-up written and not yet gone, or null. */
export function waitingFollowUp(followUps: FollowUp[]): FollowUp | null {
	return followUps.find(({ state }) => state !== followUpStates.sent) ?? null;
}

/** Why no more follow-ups may be written to the firm, or null when one may. */
export function followUpCountRefusal(followUps: FollowUp[]): string | null {
	const { mostToAFirm } = followUpLimits;
	const hasHadThemAll = sentFollowUps(followUps).length >= mostToAFirm;
	return hasHadThemAll ? `This firm has had ${mostToAFirm} follow-ups, the most any firm is sent. Nothing was written or sent.` : null;
}

/** Why it is too soon to follow the firm up, counted in UK days from the last email that went to it, or null when it is not. */
export function tooSoonRefusal(firstSentAt: string, followUps: FollowUp[], now: Date): string | null {
	const sentTimes = [firstSentAt, ...sentFollowUps(followUps).flatMap(({ sentAt }) => sentAt ?? [])];
	const lastSentAt = sentTimes.toSorted().at(-1) ?? firstSentAt;
	const daysSince = daysBetween(ukClockAt(new Date(lastSentAt)).date, ukClockAt(now).date);
	const { fewestDaysApart } = followUpLimits;
	if (daysSince >= fewestDaysApart) return null;
	return `This firm last had an email from us on ${formatBritishDate(lastSentAt)}. A follow-up waits at least ${fewestDaysApart} days. Nothing was sent.`;
}

const stateSaid: Record<FollowUpState, string> = {
	[followUpStates.drafted]: 'written, not sent',
	[followUpStates.sending]: 'being sent',
	[followUpStates.sent]: 'sent',
	[followUpStates.failed]: 'could not be sent, can be tried again'
};

/** "Follow-up 1, sent 23 Dec 2026", as the card and a Claude read it. */
export function describeFollowUp({ state, sentAt }: FollowUp, position: number): string {
	const sentOn = sentAt === null ? '' : ` ${formatBritishDate(sentAt)}`;
	return `Follow-up ${position}, ${stateSaid[state]}${sentOn}`;
}

/** Every follow-up as a Claude reads it under the first email, the oldest first; nothing when there is none. */
export function describeFollowUps(followUps: FollowUp[]): string[] {
	return followUps.flatMap((followUp, index) => ['', `${describeFollowUp(followUp, index + 1)}:`, followUp.body]);
}
