import { amendWorkflowMapAction } from './actions/amendWorkflowMapAction';
import { businessBrainActions } from './actions/businessBrainActions';
import { businessBrainDomainActions } from './actions/businessBrainDomainActions';
import { myBrainsActions } from './actions/myBrainsActions';
import { onboardingRunActions } from './actions/onboardingRunActions';
import { workflowMapActions } from './actions/workflowMapActions';
import { workflowMapRunActions } from './actions/workflowMapRunActions';
import type { McpAction } from './actionTypes';

const ownBusinessActions: McpAction[] = [
	...onboardingRunActions,
	...businessBrainActions,
	...businessBrainDomainActions,
	...myBrainsActions,
	...workflowMapActions,
	...workflowMapRunActions,
	amendWorkflowMapAction
];

/**
 * What an account that opened its own business may run before staff link it: the onboarding run, and the brain,
 * domain and workflow map of that business, with the one list that finds its organisation's id.
 */
export const actionsOpenToHeldAccounts: ReadonlySet<string> = new Set([
	...ownBusinessActions.map((action) => action.name),
	'list_organisations'
]);
