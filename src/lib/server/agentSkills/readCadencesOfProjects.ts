import { agentSkillCadenceColumns, agentSkillCadenceTable, parseAgentSkillCadenceChange } from './agentSkillRecord';
import type { AgentSkillCadenceChange } from '$lib/data/agentSkills/agentSkillOnProject';
import type { SupabaseClient } from '@supabase/supabase-js';

const mostChangesRead = 500;

/** Every change of how often the given projects expect their skills, newest first. */
export async function readCadencesOfProjects(supabase: SupabaseClient, projectIds: string[]): Promise<AgentSkillCadenceChange[]> {
	if (projectIds.length === 0) return [];
	const { data, error } = await supabase
		.from(agentSkillCadenceTable)
		.select(agentSkillCadenceColumns)
		.in('project_id', projectIds)
		.order('set_at', { ascending: false })
		.limit(mostChangesRead);
	if (error) throw error;
	return (data ?? []).map(parseAgentSkillCadenceChange);
}
