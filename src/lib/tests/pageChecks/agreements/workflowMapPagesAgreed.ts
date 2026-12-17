import { connectYourClaudeAgreement } from './connectYourClaude';
import { productWorkflowMapAgreement } from './projectMapTab';
import { companyDomainAgreement, organisationDomainAgreement } from './domainPages';
import { projectTaskAgreement } from './projectTask';
import { serviceGoalAgreement } from './serviceGoal';
import { companyWorkflowMapAgreement, organisationWorkflowMapAgreement, portalWorkflowMapAgreement } from './workflowMaps';
import type { PageAgreement } from './pageAgreement';

/** Every page that draws a workflow map, reads one beside the Domain or links back to one, the task page that shares the goal's conversation, and the public page where a newcomer's Claude connects to run its first one. */
export const workflowMapAgreements: PageAgreement[] = [
	organisationWorkflowMapAgreement,
	companyWorkflowMapAgreement,
	portalWorkflowMapAgreement,
	productWorkflowMapAgreement,
	serviceGoalAgreement,
	organisationDomainAgreement,
	companyDomainAgreement,
	projectTaskAgreement,
	connectYourClaudeAgreement
];
