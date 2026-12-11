import { fail } from '@sveltejs/kit';
import { agentSkillKeyRefusal } from '$lib/server/agentSkills/agentSkills';
import { readAgentSkillsOnProject } from '$lib/server/agentSkills/readAgentSkillsOnProjects';
import { setAgentSkillCadence } from '$lib/server/agentSkills/setAgentSkillCadence';
import { isAgentSkillCadence } from '$lib/data/agentSkills/agentSkillCadence';
import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { Actions } from './$types';

const badRequest = 400;

export const cadenceActions = {
	setCadence: async ({ locals, params, request }) => {
		const user = await requireStaff(locals);
		const { project } = await requireProjectAccess(locals, params.projectId);
		const form = await request.formData();
		const key = String(form.get('key') ?? '').trim();
		const skills = await readAgentSkillsOnProject(locals.supabase, project);
		const skill = skills.find((each) => each.key === key);
		if (skill === undefined) return fail(badRequest, { message: agentSkillKeyRefusal });
		const cadence = await setAgentSkillCadence(locals.supabase, { projectId: project.id, skill, setBy: user.id }, String(form.get('cadence') ?? ''));
		if (!isAgentSkillCadence(cadence)) return fail(badRequest, { message: cadence });
		return { message: `${skill.title} saved.` };
	}
} satisfies Actions;
