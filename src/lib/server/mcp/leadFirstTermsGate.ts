import { amendWorkflowMapActionName } from './actions/amendWorkflowMapActionName';
import { domainCheckActionName } from './actions/domainCheckActionName';
import { domainRunActionName } from './actions/domainRunActionName';
import { workflowMapRunActionName } from './actions/workflowMapRunActionName';
import { moduleOrganisationField } from './organisationModuleGate';
import { readText } from './actionTypes';
import { refusalUntilFirstTermsAccepted } from '$lib/server/leadFirstTerms/firstTermsHold';
import { filesOwnSystemsMaterial, whatALeadCanHaveKept } from '$lib/server/leadFirstTerms/sourceKindsFiled';

/** The runs that tell a Claude to read the person's systems, and the file uploads: held whatever they say of themselves. */
const runsAndUploadsHeld = [
	workflowMapRunActionName,
	domainRunActionName,
	domainCheckActionName,
	'grant_business_brain_file_upload',
	'record_business_brain_file_upload'
];

/** The filings that keep what was read: held only when what they file is of the organisation's own systems. */
const filingsHeldByKind: ReadonlySet<string> = new Set([
	'file_workflow_map',
	amendWorkflowMapActionName,
	'file_business_brain_domain',
	'file_business_brain_page',
	'file_business_brain_pages',
	'file_business_brain_page_revision'
]);

/**
 * Every connector action that can bring a lead's own material into its organisation. Each names its organisation by
 * organisationId. Reads of what is already filed are not held back.
 */
export const actionsHeldUntilFirstTermsAccepted: ReadonlySet<string> = new Set([...runsAndUploadsHeld, ...filingsHeldByKind]);

/**
 * Null when the action may run, else why not: its organisation is a lead's that has not accepted the first terms in
 * force, and the action reads its systems, uploads a file or files something of its own systems. What is public or
 * was told is filed before the terms are accepted.
 */
export async function firstTermsRefusalOf(actionName: string, input: Record<string, unknown>): Promise<string | null> {
	if (!actionsHeldUntilFirstTermsAccepted.has(actionName)) return null;
	const organisationId = readText(input, moduleOrganisationField);
	const refusal = await refusalUntilFirstTermsAccepted(organisationId);
	if (refusal === null) return null;
	if (!filingsHeldByKind.has(actionName)) return refusal;
	const isOfOwnSystems = await filesOwnSystemsMaterial(organisationId, input);
	if (!isOfOwnSystems) return null;
	return `${refusal} ${whatALeadCanHaveKept}`;
}
