import { emailStateOf, emailStates, type PickedProspect } from './pickedProspect';

/** Where a picked firm stands on the way to an approach, which decides what a row of the list offers. */
export const pickedApproachStandings = { ready: 'ready', approached: 'approached', needsEmail: 'needs_email' } as const;

export type PickedApproachStanding = (typeof pickedApproachStandings)[keyof typeof pickedApproachStandings];

/** Ready when it waits for a draft; approached when it has an email but is drafted for already or left alone; else it needs an email. */
export function pickedApproachStandingOf(prospect: PickedProspect): PickedApproachStanding {
	if (prospect.isReadyToApproach) return pickedApproachStandings.ready;
	const hasEmail = emailStateOf(prospect) === emailStates.found;
	if (hasEmail) return pickedApproachStandings.approached;
	return pickedApproachStandings.needsEmail;
}
