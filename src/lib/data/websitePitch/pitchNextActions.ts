import { daysAhead } from '$lib/data/days';
import type { PitchStep } from './pitchSteps';

type NextAction = { nextAction: string; nextActionDue: string };

const daysToSendTheSample = 2;
const daysToFollowUpTheSample = 3;

const nextActions: Record<PitchStep, (meetingDay: string, now: number) => NextAction> = {
	sample_built: (_meetingDay, now) => ({ nextAction: 'Send them the sample site', nextActionDue: daysAhead(daysToSendTheSample, now) }),
	sample_sent: (_meetingDay, now) => ({
		nextAction: 'Follow up the sample site and book a meeting',
		nextActionDue: daysAhead(daysToFollowUpTheSample, now)
	}),
	meeting_booked: (meetingDay) => ({ nextAction: 'Pitch meeting: everything else we build', nextActionDue: meetingDay })
};

/** The lead's next step once a pitch step is recorded, and the day it is due. */
export function nextActionAfter(step: PitchStep, meetingDay: string, now: number): NextAction {
	return nextActions[step](meetingDay, now);
}
