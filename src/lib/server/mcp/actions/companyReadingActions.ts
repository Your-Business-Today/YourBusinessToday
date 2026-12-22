import { accountsReadingActions } from './accountsReadingActions';
import { cashScreenActions } from './cashScreenActions';
import { cashScreenReadingActions } from './cashScreenReadingActions';
import { companyConnectionActions } from './companyConnectionActions';
import { pickedProspectActions } from './pickedProspectActions';
import { pickMoreProspectsAction } from './pickMoreProspectsAction';
import { approachActions } from './approachActions';
import { prospectResearchActions } from './prospectResearchActions';
import { prospectSummaryActions } from './prospectSummaryActions';
import { approachDiscussionActions } from './approachDiscussionActions';
import { approachRankingActions } from './approachRankingActions';
import { pipelineActions } from './pipelineActions';
import { pipelinePromptActions } from './pipelinePromptActions';
import { pipelineSendingActions } from './pipelineSendingActions';
import { approachLineUpActions } from './approachLineUpActions';
import { prospectContextActions } from './prospectContextActions';
import { approachRedraftActions } from './approachRedraftActions';
import { approachAddressActions } from './approachAddressActions';
import { approachPictureActions } from './approachPictureActions';
import { sendApproachTestAction } from './sendApproachTestAction';
import { approachTestActions } from './approachTestActions';
import { approachCloseActions } from './approachCloseActions';
import { prospectLinkActions } from './prospectLinkActions';
import { approachReplyActions } from './approachReplyActions';
import { heldReplyActions } from './heldReplyActions';
import type { McpAction } from '../actionTypes';

/** What staff read about any company before an approach: its cash from the accounts, who is behind it, a whole territory screened for cash, and the firms YBT picked by itself. */
export const companyReadingActions: McpAction[] = [...accountsReadingActions, ...companyConnectionActions, ...cashScreenActions, ...cashScreenReadingActions, ...pickedProspectActions, ...prospectResearchActions, ...prospectSummaryActions, ...approachRankingActions, ...approachDiscussionActions, ...pipelineActions, ...pipelinePromptActions, ...pipelineSendingActions, ...approachLineUpActions, ...prospectContextActions, pickMoreProspectsAction, ...approachActions, ...approachRedraftActions, ...approachAddressActions, ...approachPictureActions, ...approachTestActions, sendApproachTestAction, ...approachCloseActions, ...approachReplyActions, ...heldReplyActions, ...prospectLinkActions];
