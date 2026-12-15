import { agentSkillCadences } from '$lib/data/agentSkills/agentSkillCadence';
import { serviceCostsKey, serviceCostsPrompt } from './serviceCostsPrompt';
import type { AgentSkill } from '../agentSkill';

const isExpectedOnNoProjectByItself = () => false;

/** Each service's monthly cost and payer, read from the companies' bills into the services register (Jeremy, 14 Dec 2026). */
export const serviceCostsSkill: AgentSkill = {
	key: serviceCostsKey,
	title: 'Service costs from bills',
	purpose:
		"Reads each service's cost and the company that paid it from YBT's books and the Jewel portals' Xero bills, fills in the services register, " +
		'and flags any service paid by a company other than the one that should pay.',
	prompt: serviceCostsPrompt,
	startingCadence: agentSkillCadences.monthly,
	isExpectedOn: isExpectedOnNoProjectByItself,
	needsReportLink: false,
	command: {
		name: 'ybt-service-costs',
		title: "YBT service costs: read last month's bills into the services register",
		description: "Read each service's cost and payer for last month from the companies' bills, fill in the services register and flag any paid by the wrong company.",
		text:
			'Read the service costs. Find the YourBusinessToday project with list_projects, ' +
			'then run read_agent_skill with the key service_costs_from_bills and that projectId, and follow every line of what it answers. ' +
			'Show me the register before you save its new version.'
	}
};
