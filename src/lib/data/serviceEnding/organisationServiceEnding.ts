import type { ExitStep } from './exitSteps';
import type { ServiceEndConfirmation } from './serviceEndConfirmation';

/**
 * What the Billing tab shows of the organisation's end of service: its confirmations, latest first, the exit steps
 * taken after them, and whether drafts send by themselves.
 */
export type OrganisationServiceEnding = { confirmations: ServiceEndConfirmation[]; steps: ExitStep[]; isSendingAutomatic: boolean };

/** Whether the organisation has any end-of-service confirmation for the Billing tab to show. */
export function hasServiceEndConfirmations(serviceEnding: OrganisationServiceEnding | null): boolean {
	if (serviceEnding === null) return false;
	const { confirmations } = serviceEnding;
	return confirmations.length > 0;
}
