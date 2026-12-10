import { isAgentSkillCadence, agentSkillCadences } from '$lib/data/agentSkills/agentSkillCadence';
import type { AgentSkillCadenceChange, AgentSkillRun } from '$lib/data/agentSkills/agentSkillOnProject';

export const agentSkillRunTable = 'agent_skill_runs';
export const agentSkillCadenceTable = 'agent_skill_cadences';

export const agentSkillRunColumns = 'id, project_id, skill_key, outcome, report_url, needs_attention, run_by_name, run_at';
export const agentSkillCadenceColumns = 'project_id, skill_key, cadence, set_by_name, set_at';

export function parseAgentSkillRun(row: Record<string, unknown>): AgentSkillRun {
	return {
		id: row.id as string,
		projectId: row.project_id as string,
		skillKey: row.skill_key as string,
		outcome: row.outcome as string,
		reportUrl: (row.report_url as string) ?? '',
		needsAttention: row.needs_attention === true,
		runByName: (row.run_by_name as string) ?? '',
		runAt: row.run_at as string
	};
}

export function parseAgentSkillCadenceChange(row: Record<string, unknown>): AgentSkillCadenceChange {
	const cadence = isAgentSkillCadence(row.cadence) ? row.cadence : agentSkillCadences.off;
	return {
		projectId: row.project_id as string,
		skillKey: row.skill_key as string,
		cadence,
		setByName: (row.set_by_name as string) ?? '',
		setAt: row.set_at as string
	};
}
