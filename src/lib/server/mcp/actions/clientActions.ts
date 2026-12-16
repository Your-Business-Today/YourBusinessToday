import { phoneLineActions } from './phoneLineActions';
import { areaMapActions } from './areaMapActions';
import { clientContactActions } from './clientContactActions';
import { clientDocumentActions } from './clientDocumentActions';
import { contractPackActions } from './contractPackActions';
import { contractPackSendingActions } from './contractPackSendingActions';
import { serviceEndConfirmationActions } from './serviceEndConfirmationActions';
import { serviceEndStepActions } from './serviceEndStepActions';
import { contractPackCountersigningActions } from './contractPackCountersigningActions';
import { companyResearchActions } from './companyResearchActions';
import { emailOwnerActions } from './emailOwnerActions';
import { inboxTriageActions } from './inboxTriageActions';
import { followUpActions } from './followUpActions';
import { peopleRegisterActions } from './peopleRegisterActions';
import { personApproachActions } from './personApproachActions';
import { salesSkillActions } from './salesSkillActions';
import { personLinkActions } from './personLinkActions';
import { personResearchActions } from './personResearchActions';
import { captureActions } from './captureActions';
import { profileFactActions } from './profileFactActions';
import { connectionActions } from './connectionActions';
import { networkActions } from './networkActions';
import { neverApproachActions } from './neverApproachActions';
import { personUpdateActions } from './personUpdateActions';
import { clientDetailActions } from './clientDetailActions';
import { clientGroupActions } from './clientGroupActions';
import { clientProfileActions } from './clientProfileActions';
import { companySearchActions } from './companySearchActions';
import { clientContinuityCopyActions } from './clientContinuityCopyActions';
import { clientProjectActions } from './clientProjectActions';
import { clientRegisterActions } from './clientRegisterActions';
import { websiteCheckActions } from './websiteCheckActions';
import { websitePitchActions } from './websitePitchActions';
import { clientSetUpActions } from './clientSetUpActions';
import { clientRemovalActions } from './clientRemovalActions';
import { leadConversationActions } from './leadConversationActions';
import { leadOrganisationActions } from './leadOrganisationActions';
import { leadFirstTermsActions } from './leadFirstTermsActions';
import { leadQuoteActions } from './leadQuoteActions';
import { quoteSendingActions } from './quoteSendingActions';
import { quoteBillingActions } from './quoteBillingActions';
import { filedEmailActions } from './filedEmailActions';
import { gmailSendingActions } from './gmailSendingActions';
import { leadFromEmailActions } from './leadFromEmailActions';
import { officerActions } from './officerActions';
import { officerAppointmentActions } from './officerAppointmentActions';
import { salesLeaderboardActions } from './salesLeaderboardActions';
import { newsletterActions } from './newsletterActions';
import type { McpAction } from '../actionTypes';

export const clientActions: McpAction[] = [
	...clientRegisterActions,
	...websiteCheckActions,
	...websitePitchActions,
	...clientDetailActions,
	...clientProfileActions,
	...clientGroupActions,
	...companySearchActions,
	...clientContinuityCopyActions,
	...clientContactActions,
	...leadConversationActions,
	...leadQuoteActions,
	...quoteSendingActions,
	...quoteBillingActions,
	...filedEmailActions,
	...gmailSendingActions,
	...leadFromEmailActions,
	...salesLeaderboardActions,
	...companyResearchActions,
	...leadOrganisationActions,
	...leadFirstTermsActions,
	...clientSetUpActions,
	...peopleRegisterActions,
	...personUpdateActions,
	...followUpActions,
	...emailOwnerActions,
	...inboxTriageActions,
	...personLinkActions,
	...officerActions,
	...officerAppointmentActions,
	...personResearchActions,
	...captureActions,
	...profileFactActions,
	...connectionActions,
	...networkActions,
	...neverApproachActions,
	...personApproachActions,
	...salesSkillActions,
	...clientProjectActions,
	...clientRemovalActions,
	...clientDocumentActions,
	...contractPackActions,
	...contractPackSendingActions,
	...serviceEndConfirmationActions,
	...serviceEndStepActions,
	...contractPackCountersigningActions,
	...areaMapActions,
	...newsletterActions,
	...phoneLineActions
];
