import { agentSkillActions } from './agentSkillActions';
import { blueprintRefreshActions } from './blueprintRefreshActions';
import { deployActions } from './deployActions';
import { deployHistoryActions } from './deployHistoryActions';
import { feedActions } from './feedActions';
import { ideaActions } from './ideaActions';
import { projectErrorActions } from './projectErrorActions';
import { kitVersionActions } from './kitVersionActions';
import { projectBlueprintActions } from './projectBlueprintActions';
import { projectCreateActions } from './projectCreateActions';
import { projectJourneyMapActions } from './projectJourneyMapActions';
import { projectOrderActions } from './projectOrderActions';
import { projectOwnershipActions } from './projectOwnershipActions';
import { projectReadActions } from './projectReadActions';
import { projectTypeActions } from './projectTypeActions';
import { projectRemovalActions } from './projectRemovalActions';
import { projectWriteActions } from './projectWriteActions';
import { siteMapRunActions } from './siteMapRunActions';
import type { McpAction } from '../actionTypes';

export const projectActions: McpAction[] = [
	...projectReadActions,
	...projectBlueprintActions,
	...projectJourneyMapActions,
	...siteMapRunActions,
	...blueprintRefreshActions,
	...kitVersionActions,
	...feedActions,
	...projectCreateActions,
	...projectWriteActions,
	...projectTypeActions,
	...deployActions,
	...deployHistoryActions,
	...projectRemovalActions,
	...projectOrderActions,
	...projectOwnershipActions,
	...agentSkillActions,
	...ideaActions,
	...projectErrorActions
];
