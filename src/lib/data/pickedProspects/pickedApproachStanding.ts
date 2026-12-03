import { emailStateOf, emailStates, type PickedProspect } from './pickedProspect';
import { researchTopicOrder } from '../prospectResearch/researchTopics';

/** Where a picked firm stands on the way to an approach, which decides what a row of the list offers. */
export const pickedApproachStandings = { ready: 'ready', researching: 'researching', approached: 'approached', needsEmail: 'needs_email' } as const;

export type PickedApproachStanding = (typeof pickedApproachStandings)[keyof typeof pickedApproachStandings];

/**
 * Ready when it waits for a draft; researching until all five findings are kept; needing an email when it has none;
 * else approached, drafted for already or left alone.
 */
export function pickedApproachStandingOf(prospect: PickedProspect): PickedApproachStanding {
	if (prospect.isReadyToApproach) return pickedApproachStandings.ready;
	const isStillResearching = prospect.findingCount < researchTopicOrder.length;
	if (isStillResearching) return pickedApproachStandings.researching;
	const hasEmail = emailStateOf(prospect) === emailStates.found;
	if (hasEmail) return pickedApproachStandings.approached;
	return pickedApproachStandings.needsEmail;
}
