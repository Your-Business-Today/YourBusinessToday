import { formatBritishDate } from '$lib/data/britishDate';
import type { ClientEventKind } from '$lib/server/clients/clientEventRecord';

/** The sample-site pitch, in the order it is worked: a sample built, sent to the lead, then a meeting booked. */
export const pitchSteps = ['sample_built', 'sample_sent', 'meeting_booked'] as const;

export type PitchStep = (typeof pitchSteps)[number];

/** The filter for a flagged lead with no step recorded yet. */
export const pitchNotStarted = 'not_started';

export type PitchFilter = PitchStep | typeof pitchNotStarted;

export const pitchFilterLabels: Record<PitchFilter, string> = {
	not_started: 'Not started',
	sample_built: 'Sample built',
	sample_sent: 'Sample sent',
	meeting_booked: 'Meeting booked'
};

export const pitchStepEventKinds: Record<PitchStep, ClientEventKind> = {
	sample_built: 'pitch_sample_built',
	sample_sent: 'pitch_sample_sent',
	meeting_booked: 'pitch_meeting_booked'
};

/** Where a lead's pitch stands: its latest step, what was recorded with it, and when. */
export type PitchStanding = { step: PitchStep; sampleUrl: string; sentTo: string; day: string; recordedAt: string };

export function pitchStepOfEvent(kind: ClientEventKind): PitchStep | null {
	return pitchSteps.find((step) => pitchStepEventKinds[step] === kind) ?? null;
}

export function pitchFilterOf(standing: PitchStanding | null): PitchFilter {
	return standing?.step ?? pitchNotStarted;
}

export function readPitchFilter(value: string | null): PitchFilter | null {
	const filters: PitchFilter[] = [pitchNotStarted, ...pitchSteps];
	return filters.find((filter) => filter === value) ?? null;
}

const standingSentences: Record<PitchStep, (standing: PitchStanding) => string> = {
	sample_built: ({ sampleUrl, recordedAt }) => `Sample built (${sampleUrl}) on ${formatBritishDate(recordedAt)}`,
	sample_sent: ({ sentTo, day }) => `Sample sent to ${sentTo} on ${formatBritishDate(day)}`,
	meeting_booked: ({ day }) => `Meeting booked for ${formatBritishDate(day)}`
};

export function describePitchStanding(standing: PitchStanding | null): string {
	if (standing === null) return 'Pitch not started: no sample built yet';
	return standingSentences[standing.step](standing);
}
