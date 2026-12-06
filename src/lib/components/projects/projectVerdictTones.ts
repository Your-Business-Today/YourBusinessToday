import type { ProjectVerdict } from '$lib/data/projectVerdict';

/** The colour each verdict is shown in: a bug in the alarm colour, a wait in caution, a stall quiet, on track in go. */
export const projectVerdictTones: Record<ProjectVerdict, string> = {
	bugsOpen: 'border-negative text-negative',
	waitingOnPeople: 'border-caution text-caution',
	stalled: 'border-line-strong text-ink-muted',
	onTrack: 'border-positive text-positive'
};
