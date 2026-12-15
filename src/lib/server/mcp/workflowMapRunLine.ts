import { olderOnePromptOpening, onePromptOpening } from '$lib/onboarding/onboarding';
import { workflowMapRequest } from '$lib/data/personRequests';
import { onboardingRunActionName } from './actions/onboardingRunActionName';
import { workflowMapRunActionName } from './actions/workflowMapRunActionName';
import { readActionToolName } from './actionToolNames';
import type { OrganisationMembership } from '$lib/data/organisationAccess';

/**
 * For a person on an organisation: the one prompt, in either wording a person may hold, starts the onboarding run
 * of that organisation, which hands out each run in turn, and "map the workflows" starts a workflow map run.
 */
export function workflowMapRunLine(
	memberships: OrganisationMembership[],
	nameOf: (organisationId: string) => string
): string | null {
	if (memberships.length === 0) return null;
	const organisations = memberships.map(({ organisationId }) => `${nameOf(organisationId)} (${organisationId})`).join(', ');
	const onePrompt = `the one prompt on the portal ("${onePromptOpening}", or "${olderOnePromptOpening}" as it was first worded)`;
	return (
		`When ${onePrompt} is run, call ${readActionToolName} with ${onboardingRunActionName} and the organisationId of ${organisations} first, ` +
		`and follow what it answers: it gives the one next step. To run your workflow map alone, as "${workflowMapRequest}" asks, ` +
		`call ${readActionToolName} with ${workflowMapRunActionName} the same way.`
	);
}
