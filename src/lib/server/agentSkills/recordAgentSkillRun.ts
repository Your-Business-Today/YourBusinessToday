import { validateAgentSkillRun, type AgentSkillRunGiven } from '$lib/data/agentSkills/agentSkillRunRules';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { agentSkillRunColumns, agentSkillRunTable, parseAgentSkillRun } from './agentSkillRecord';
import { reportLinkRefusal } from './agentSkills';
import type { AgentSkill } from './agentSkill';
import type { AgentSkillRun } from '$lib/data/agentSkills/agentSkillOnProject';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Keeps one run of a skill on a project, stamped by the database's clock, or answers the sentence saying why not. */
export async function recordAgentSkillRun(
	supabase: SupabaseClient,
	where: { projectId: string; skill: AgentSkill; runBy: string },
	given: AgentSkillRunGiven
): Promise<AgentSkillRun | string> {
	const run = validateAgentSkillRun(given);
	if (typeof run === 'string') return run;
	const isMissingItsReport = where.skill.needsReportLink && run.reportUrl === '';
	if (isMissingItsReport) return reportLinkRefusal(where.skill);
	const runByName = await getDisplayNameOf(supabase, where.runBy);
	const row = {
		project_id: where.projectId,
		skill_key: where.skill.key,
		outcome: run.outcome,
		report_url: run.reportUrl,
		needs_attention: run.needsAttention,
		run_by: where.runBy,
		run_by_name: runByName
	};
	const { data, error } = await supabase.from(agentSkillRunTable).insert(row).select(agentSkillRunColumns).single();
	if (error) throw error;
	return parseAgentSkillRun(data);
}
