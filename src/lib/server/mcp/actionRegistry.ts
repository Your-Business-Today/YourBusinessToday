import { accountActions } from './actions/accountActions';
import { moduleAreaActions } from './actions/moduleAreaActions';
import { areaFeedActions } from './actions/areaFeedActions';
import { claimActions } from './actions/claimActions';
import { clientActions } from './actions/clientActions';
import { companyReadingActions } from './actions/companyReadingActions';
import { conversationActions } from './actions/conversationActions';
import { dataInventoryActions } from './actions/dataInventoryActions';
import { filingActions } from './actions/filingActions';
import { goalActions } from './actions/goalActions';
import { jobAdvertActions } from './actions/jobAdvertActions';
import { observationActions } from './actions/observationActions';
import { organisationActions } from './actions/organisationActions';
import { patchActions } from './actions/patchActions';
import { patchCompanyActions } from './actions/patchCompanyActions';
import { patchLeadActions } from './actions/patchLeadActions';
import { patchPlaceActions } from './actions/patchPlaceActions';
import { portalActions } from './actions/portalActions';
import { premisesActions } from './actions/premisesActions';
import { projectActions } from './actions/projectActions';
import { projectLibraryActions } from './actions/projectLibraryActions';
import { projectMembershipActions } from './actions/projectMembershipActions';
import { projectPeopleActions } from './actions/projectPeopleActions';
import { registerActions } from './actions/registerActions';
import { sectorActions } from './actions/sectorActions';
import { serverErrorActions } from './actions/serverErrorActions';
import { sightingActions } from './actions/sightingActions';
import { sightingLeadActions } from './actions/sightingLeadActions';
import { summaryActions } from './actions/summaryActions';
import { projectStateActions } from './actions/projectStateActions';
import { nextTurnActions } from './actions/nextTurnActions';
import { answerTurnActions } from './actions/answerTurnActions';
import { linkPersonActions } from './actions/linkPersonActions';
import { supportTaskActions } from './actions/supportTaskActions';
import { taskActions } from './actions/taskActions';
import { todoActions } from './actions/todoActions';
import { waitingActions } from './actions/waitingActions';
import { actionAudiences, type ActionArea, type McpAction } from './actionTypes';
import { actionsOpenToHeldAccounts } from './heldAccountActions';
import type { AccountStanding } from './resolveAccountStanding';

const everyAction: McpAction[] = [
	...accountActions,
	...clientActions,
	...companyReadingActions,
	...organisationActions,
	...moduleAreaActions,
	...patchActions,
	...patchCompanyActions,
	...jobAdvertActions,
	...patchLeadActions,
	...registerActions,
	...filingActions,
	...sectorActions,
	...claimActions,
	...sightingActions,
	...sightingLeadActions,
	...premisesActions,
	...patchPlaceActions,
	...areaFeedActions,
	...observationActions,
	...projectActions,
	...projectLibraryActions,
	...projectPeopleActions,
	...projectMembershipActions,
	...goalActions,
	...supportTaskActions,
	...portalActions,
	...serverErrorActions,
	...dataInventoryActions,
	...conversationActions,
	...waitingActions,
	...summaryActions,
	...projectStateActions,
	...nextTurnActions,
	...answerTurnActions,
	...linkPersonActions,
	...taskActions,
	...todoActions
];

export function actionsFor(standing: AccountStanding, area: ActionArea | null): McpAction[] {
	return everyAction
		.filter((action) => isForAudience(action, standing))
		.filter((action) => area === null || action.area === area)
		.sort((left, right) => left.name.localeCompare(right.name));
}

export function findAction(name: string, standing: AccountStanding): McpAction | null {
	return actionsFor(standing, null).find((action) => action.name === name) ?? null;
}

export function areasFor(standing: AccountStanding): ActionArea[] {
	return [...new Set(actionsFor(standing, null).map((action) => action.area))];
}

function isForAudience(action: McpAction, standing: AccountStanding): boolean {
	const isHeldToOwnBusiness = (standing.heldOrganisationId ?? null) !== null;
	if (isHeldToOwnBusiness && !actionsOpenToHeldAccounts.has(action.name)) return false;
	if (action.audience === actionAudiences.everyone) return true;
	if (action.audience === actionAudiences.admin) return standing.isAdmin;
	return standing.isStaff;
}
