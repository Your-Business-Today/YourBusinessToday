import { boardroomActions } from './boardroomActions';
import { confirmedWorkflowMapActions } from './confirmedWorkflowMapActions';
import { documentInputActions } from './documentInputActions';
import { documentSigningActions } from './documentSigningActions';
import { documentReviewActions } from './documentReviewActions';
import { contractPositionActions } from './contractPositionActions';
import { mapProductsAndPeopleActions } from './mapProductsAndPeopleActions';
import { organisationDocumentActions } from './projectDocumentActions';
import { organisationExportActions } from './organisationExportActions';
import { organisationInviteActions } from './organisationInviteActions';
import { organisationModuleActions } from './organisationModuleActions';
import { organisationPeopleActions } from './organisationPeopleActions';
import { prospectApproverActions } from './prospectApproverActions';
import { organisationProjectActions } from './organisationProjectActions';
import { organisationReadActions } from './organisationReadActions';
import { morningBriefActions } from './morningBriefActions';
import { organisationWriteActions } from './organisationWriteActions';
import { organisationVatActions } from './organisationVatActions';
import { teamWorkActions } from './teamWorkActions';
import { amendWorkflowMapAction } from './amendWorkflowMapAction';
import { onboardingRunActions } from './onboardingRunActions';
import { workflowMapActions } from './workflowMapActions';
import { workflowMapRunActions } from './workflowMapRunActions';
import { organisationMailboxActions } from './organisationMailboxActions';
import { companyCallActions } from './companyCallActions';
import { companyCallFailureActions } from './companyCallFailureActions';
import { companyPhoneMessageActions } from './companyPhoneMessageActions';
import { companyCallOutActions } from './companyCallOutActions';
import { receptionistMinutesActions } from './receptionistMinutesActions';
import { businessProfileActions } from './businessProfileActions';
import { mailHandleActions } from './mailHandleActions';
import { companyInboxActions } from './companyInboxActions';
import { skillSwapActions } from './skillSwapActions';
import { organisationEmailFilingActions } from './organisationEmailFilingActions';
import { emailTagActions } from './emailTagActions';
import type { McpAction } from '../actionTypes';

export const organisationActions: McpAction[] = [
	...organisationReadActions,
	...morningBriefActions,
	...organisationMailboxActions,
	...companyCallActions,
	...companyPhoneMessageActions,
	...companyCallFailureActions,
	...companyCallOutActions,
	...receptionistMinutesActions,
	...mailHandleActions,
	...companyInboxActions,
	...businessProfileActions,
	...skillSwapActions,
	...organisationEmailFilingActions,
	...emailTagActions,
	...organisationWriteActions,
	...organisationVatActions,
	...organisationInviteActions,
	...organisationExportActions,
	...organisationDocumentActions,
	...documentInputActions,
	...documentSigningActions,
	...documentReviewActions,
	...contractPositionActions,
	...organisationModuleActions,
	...boardroomActions,
	...organisationPeopleActions,
	...prospectApproverActions,
	...organisationProjectActions,
	...teamWorkActions,
	...workflowMapActions,
	amendWorkflowMapAction,
	...mapProductsAndPeopleActions,
	...confirmedWorkflowMapActions,
	...workflowMapRunActions,
	...onboardingRunActions
];
