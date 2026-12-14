import { agentSkillCadences } from '$lib/data/agentSkills/agentSkillCadence';
import { portalDriftKey, portalDriftPrompt } from './portalDriftPrompt';
import { isCustomerPortal } from './isCustomerPortal';
import type { AgentSkill } from '../agentSkill';

/** How far the live customer portals have drifted apart in what the type shares, read monthly. */
export const portalDriftSkill: AgentSkill = {
	key: portalDriftKey,
	title: 'Portal drift check',
	purpose:
		'Compares what the customer portal type shares across its live portals and reports the files that differ and the commits one has that the others lack, ' +
		'so a fix made in one portal reaches every portal of the type.',
	prompt: portalDriftPrompt,
	startingCadence: agentSkillCadences.monthly,
	isExpectedOn: isCustomerPortal,
	needsReportLink: true,
	command: {
		name: 'ybt-portal-drift',
		title: 'YBT portal drift: compare the live portals',
		description: 'Read how far the live customer portals have drifted apart in what they share, publish the report and record the run on each portal.',
		text:
			'Run the portal drift check. Run list_project_types and find the customer portal type’s reference project, ' +
			'then run read_agent_skill with the key portal_drift_check and that projectId, and follow every line of what it answers. ' +
			'Show me the report before you record anything.'
	}
};
