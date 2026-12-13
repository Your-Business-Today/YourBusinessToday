import { agentSkillCadences } from '$lib/data/agentSkills/agentSkillCadence';
import { createPortalKey, createPortalPrompt } from './createPortalPrompt';
import { isCustomerPortal } from './isCustomerPortal';
import type { AgentSkill } from '../agentSkill';

/** A new company's portal made from the live customer portals, with the exclusion lists as its guardrail. */
export const createPortalSkill: AgentSkill = {
	key: createPortalKey,
	title: 'Create a customer portal',
	purpose:
		'Makes a new company’s portal from what the live customer portals hold in common, the reference portal’s copy winning where they differ, ' +
		'with nothing of one client’s carried to another and an empty skills list, and sets the new project to the customer portal type.',
	prompt: createPortalPrompt,
	startingCadence: agentSkillCadences.off,
	isExpectedOn: isCustomerPortal,
	needsReportLink: false,
	command: {
		name: 'ybt-new-portal',
		title: 'YBT new portal: create a customer portal',
		description: 'Create a new company’s customer portal from the live portals, with no template in between, and record it on its project.',
		text:
			'Create a customer portal. Run list_project_types and find the customer portal type’s reference project, ' +
			'then run read_agent_skill with the key create_customer_portal and that projectId, and follow every line of what it answers.'
	}
};
