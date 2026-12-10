import { standingWords } from '$lib/data/agentSkills/describeAgentSkillStanding';
import { isWaitingToRun } from '$lib/data/agentSkills/agentSkillStanding';
import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { projectHref, projectSegments } from '$lib/components/projects/projectAddresses';
import { readAgentSkillsOnProject } from './readAgentSkillsOnProjects';
import type { ProjectHeaderFact } from '$lib/data/projectHeaderFacts';
import type { Project } from '$lib/server/projects/projectRecord';

const noFacts: ProjectHeaderFact[] = [];

/** One quiet header fact for each skill overdue or never run on the project, for the team alone; none before 0336 has run. */
export async function readAgentSkillHeaderFacts(locals: App.Locals, project: Project): Promise<ProjectHeaderFact[]> {
	const flags = await getProfileFlags(locals.supabase);
	const isTeam = flags.isStaff || flags.isAdmin;
	if (!isTeam) return noFacts;
	try {
		const skills = await readAgentSkillsOnProject(locals.supabase, project);
		const href = projectHref(project.id, projectSegments.agentSkills);
		return skills
			.filter((skill) => isWaitingToRun(skill.standing))
			.map((skill) => ({ label: `${skill.title} ${standingWords(skill.standing).toLowerCase()}`, href }));
	} catch (failure) {
		if (isSchemaNotYetMigrated(failure)) return noFacts;
		throw failure;
	}
}
