import { amendWorkflowMapActionName } from './actions/amendWorkflowMapActionName';
import { domainCheckActionName } from './actions/domainCheckActionName';
import { domainRunActionName } from './actions/domainRunActionName';
import { workflowMapRunActionName } from './actions/workflowMapRunActionName';
import { moduleOrganisationField } from './organisationModuleGate';
import { readText } from './actionTypes';
import { refusalUntilFirstTermsAccepted } from '$lib/server/leadFirstTerms/firstTermsHold';

/**
 * Every connector action that brings a lead's own material into its organisation: the runs that tell a Claude to read
 * the person's systems, and the filings and file uploads that keep what was read. Each names its organisation by
 * organisationId. Reads of what is already filed are not held back.
 */
export const actionsHeldUntilFirstTermsAccepted: ReadonlySet<string> = new Set([
	workflowMapRunActionName,
	'file_workflow_map',
	amendWorkflowMapActionName,
	domainRunActionName,
	domainCheckActionName,
	'file_business_brain_domain',
	'file_business_brain_page',
	'file_business_brain_pages',
	'file_business_brain_page_revision',
	'grant_business_brain_file_upload',
	'record_business_brain_file_upload'
]);

/** Null when the action may run, else why not: its organisation is a lead's that has not accepted the first terms in force. */
export async function refusalUntilLeadAcceptsFirstTerms(actionName: string, input: Record<string, unknown>): Promise<string | null> {
	if (!actionsHeldUntilFirstTermsAccepted.has(actionName)) return null;
	return refusalUntilFirstTermsAccepted(readText(input, moduleOrganisationField));
}
