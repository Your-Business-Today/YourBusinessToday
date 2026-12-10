import { validateAgentSkillCadence } from '$lib/data/agentSkills/agentSkillRules';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { agentSkillCadenceTable } from './agentSkillRecord';
import { isAgentSkillCadence, type AgentSkillCadence } from '$lib/data/agentSkills/agentSkillCadence';
import type { AgentSkillOnProject } from '$lib/data/agentSkills/agentSkillOnProject';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Keeps a new cadence for a skill on a project as the latest, or answers the sentence saying why nothing changed. */
export async function setAgentSkillCadence(
	supabase: SupabaseClient,
	{ projectId, skill, setBy }: { projectId: string; skill: AgentSkillOnProject; setBy: string },
	given: string
): Promise<AgentSkillCadence | string> {
	const cadence = validateAgentSkillCadence(given, skill.cadence);
	if (!isAgentSkillCadence(cadence)) return cadence;
	const setByName = await getDisplayNameOf(supabase, setBy);
	const row = { project_id: projectId, skill_key: skill.key, cadence, set_by: setBy, set_by_name: setByName };
	const { error } = await supabase.from(agentSkillCadenceTable).insert(row);
	if (error) throw error;
	return cadence;
}
