import { portalBillingActions } from './portalBillingActions';
import { portalBrainActions } from './portalBrainActions';
import { portalExportActions } from './portalExportActions';
import { portalPeopleActions } from './portalPeopleActions';
import { portalQuoteActions } from './portalQuoteActions';
import { portalRequestReadActions } from './portalRequestReadActions';
import { portalRequestWriteActions } from './portalRequestWriteActions';
import { portalSavingsActions } from './portalSavingsActions';
import { portalWorkflowMapActions } from './portalWorkflowMapActions';
import type { McpAction } from '../actionTypes';

/** What a client contact reaches through the connector: the same as their portal. */
export const portalActions: McpAction[] = [
	...portalRequestReadActions,
	...portalRequestWriteActions,
	...portalWorkflowMapActions,
	...portalBrainActions,
	...portalQuoteActions,
	...portalExportActions,
	...portalSavingsActions,
	...portalPeopleActions,
	...portalBillingActions
];
