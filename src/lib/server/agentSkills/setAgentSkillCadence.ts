import { validateAgentSkillCadence } from '$lib/data/agentSkills/agentSkillRunRules';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { agentSkillCadenceTable } from './agentSkillRecord';
import { isAgentSkillCadence, type AgentSkillCadence } from '$lib/data/agentSkills/agentSkillCadence';
import type { AgentSkillOnProject } from '$lib/data/agentSkills/agentSkillOnProject';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Keeps a new cadence for a skill on a project as the latest, or answers the sentence saying why nothing changed. */
export async function setAgentSkillCadence(
	supabase: SupabaseClient,
	where: { projectId: string; skill: AgentSkillOnProject; setBy: string },
	given: string
): Promise<AgentSkillCadence | string> {
	const cadence = validateAgentSkillCadence(given, where.skill.cadence);
	if (!isAgentSkillCadence(cadence)) return cadence;
	const setByName = await getDisplayNameOf(supabase, where.setBy);
	const row = { project_id: where.projectId, skill_key: where.skill.key, cadence, set_by: where.setBy, set_by_name: setByName };
	const { error } = await supabase.from(agentSkillCadenceTable).insert(row);
	if (error) throw error;
	return cadence;
}
