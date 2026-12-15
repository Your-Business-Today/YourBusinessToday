import { companyDomainAgreement, organisationDomainAgreement } from './domainPages';
import { projectTaskAgreement } from './projectTask';
import { serviceGoalAgreement } from './serviceGoal';
import { companyWorkflowMapAgreement, organisationWorkflowMapAgreement, portalWorkflowMapAgreement } from './workflowMaps';
import type { PageAgreement } from './pageAgreement';

/** Every page that draws a workflow map, reads one beside the Domain or links back to one, and the task page that shares the goal's conversation. */
export const workflowMapAgreements: PageAgreement[] = [
	organisationWorkflowMapAgreement,
	companyWorkflowMapAgreement,
	portalWorkflowMapAgreement,
	serviceGoalAgreement,
	organisationDomainAgreement,
	companyDomainAgreement,
	projectTaskAgreement
];
