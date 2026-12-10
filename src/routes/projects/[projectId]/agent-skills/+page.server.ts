import { agentSkills } from '$lib/server/agentSkills/agentSkills';
import { readAgentSkillRuns } from '$lib/server/agentSkills/readAgentSkillRuns';
import { readAgentSkillsOnProject } from '$lib/server/agentSkills/readAgentSkillsOnProjects';
import { readTogether } from '$lib/server/http/readTogether';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { requireStaff } from '$lib/server/auth/requireStaff';
import { cadenceActions } from './cadenceActions';
import type { Actions, PageServerLoad } from './$types';

const skillTitlesByKey = Object.fromEntries(agentSkills.map((skill) => [skill.key, skill.title]));

export const load: PageServerLoad = async ({ locals, params }) => {
	await requireStaff(locals);
	const { project } = await requireProjectAccess(locals, params.projectId);
	const reads = await readTogether({
		skills: readAgentSkillsOnProject(locals.supabase, project),
		runs: readAgentSkillRuns(locals.supabase, project.id)
	});
	return { project, ...reads, skillTitlesByKey };
};

export const actions = { ...cadenceActions } satisfies Actions;
