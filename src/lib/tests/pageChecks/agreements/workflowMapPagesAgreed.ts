import { productWorkflowMapAgreement } from './productWorkflowMap';
import { projectTaskAgreement } from './projectTask';
import { serviceGoalAgreement } from './serviceGoal';
import { companyWorkflowMapAgreement, organisationWorkflowMapAgreement, portalWorkflowMapAgreement } from './workflowMaps';
import type { PageAgreement } from './pageAgreement';

/** Every page that draws a workflow map or links back to one, and the task page that shares the goal's conversation. */
export const workflowMapAgreements: PageAgreement[] = [
	organisationWorkflowMapAgreement,
	companyWorkflowMapAgreement,
	portalWorkflowMapAgreement,
	productWorkflowMapAgreement,
	serviceGoalAgreement,
	projectTaskAgreement
];
