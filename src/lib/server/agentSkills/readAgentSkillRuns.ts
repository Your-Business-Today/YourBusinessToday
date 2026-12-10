import { agentSkillRunColumns, agentSkillRunTable, parseAgentSkillRun } from './agentSkillRecord';
import type { AgentSkillRun } from '$lib/data/agentSkills/agentSkillOnProject';
import type { SupabaseClient } from '@supabase/supabase-js';

export const mostRunsShown = 20;
const mostRunsReadForLatest = 500;

/** A project's runs, newest first: of every skill, or of one. */
export async function readAgentSkillRuns(supabase: SupabaseClient, projectId: string, skillKey?: string): Promise<AgentSkillRun[]> {
	let query = supabase.from(agentSkillRunTable).select(agentSkillRunColumns).eq('project_id', projectId);
	if (skillKey !== undefined) query = query.eq('skill_key', skillKey);
	const { data, error } = await query.order('run_at', { ascending: false }).limit(mostRunsShown);
	if (error) throw error;
	return (data ?? []).map(parseAgentSkillRun);
}

/** The runs of many projects, newest first, for finding each project's last run of each skill. */
export async function readRunsOfProjects(supabase: SupabaseClient, projectIds: string[]): Promise<AgentSkillRun[]> {
	if (projectIds.length === 0) return [];
	const { data, error } = await supabase
		.from(agentSkillRunTable)
		.select(agentSkillRunColumns)
		.in('project_id', projectIds)
		.order('run_at', { ascending: false })
		.limit(mostRunsReadForLatest);
	if (error) throw error;
	return (data ?? []).map(parseAgentSkillRun);
}
