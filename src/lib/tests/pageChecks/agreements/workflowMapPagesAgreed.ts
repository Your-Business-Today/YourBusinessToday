import { serviceGoalAgreement } from './serviceGoal';
import { companyWorkflowMapAgreement, organisationWorkflowMapAgreement, portalWorkflowMapAgreement } from './workflowMaps';
import type { PageAgreement } from './pageAgreement';

/** Every page that draws a workflow map or links back to one. */
export const workflowMapAgreements: PageAgreement[] = [
	organisationWorkflowMapAgreement,
	companyWorkflowMapAgreement,
	portalWorkflowMapAgreement,
	serviceGoalAgreement
];
