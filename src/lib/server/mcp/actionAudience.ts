import { actionAudiences, type McpAction } from './actionTypes';
import { actionsOpenToHeldAccounts } from './heldAccountActions';
import type { AccountStanding } from './resolveAccountStanding';

/** Whether an action is offered to this account: by its audience, and only from the few open to it while it is held to the business it opened. */
export function isForAudience(action: McpAction, standing: AccountStanding): boolean {
	const isHeldToOwnBusiness = (standing.heldOrganisationId ?? null) !== null;
	if (isHeldToOwnBusiness && !actionsOpenToHeldAccounts.has(action.name)) return false;
	if (action.audience === actionAudiences.everyone) return true;
	if (action.audience === actionAudiences.admin) return standing.isAdmin;
	return standing.isStaff;
}
