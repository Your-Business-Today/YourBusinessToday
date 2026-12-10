import { readAgentSkillCadences } from './readAgentSkillCadences';
import { readRunsOfProjects } from './readAgentSkillRuns';
import { agentSkillsOnProject } from './agentSkillsOnProject';
import { isWaitingToRun } from '$lib/data/agentSkills/agentSkillStanding';
import type { AgentSkillOnProject } from '$lib/data/agentSkills/agentSkillOnProject';
import type { Project } from '$lib/server/projects/projectRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

export type ProjectSkills = { project: Project; skills: AgentSkillOnProject[] };

/** Every given project with each registered skill as it stands there now. */
export async function readAgentSkillsOnProjects(supabase: SupabaseClient, projects: Project[], now = new Date()): Promise<ProjectSkills[]> {
	const projectIds = projects.map((project) => project.id);
	const [cadenceChanges, runs] = await Promise.all([readAgentSkillCadences(supabase, projectIds), readRunsOfProjects(supabase, projectIds)]);
	return projects.map((project) => ({ project, skills: agentSkillsOnProject(project, { cadenceChanges, runs }, now) }));
}

export async function readAgentSkillsOnProject(supabase: SupabaseClient, project: Project): Promise<AgentSkillOnProject[]> {
	const [reading] = await readAgentSkillsOnProjects(supabase, [project]);
	return reading.skills;
}

/** The skills waiting to run on each project, the projects with none left out. */
export function skillsWaitingToRun(readings: ProjectSkills[]): ProjectSkills[] {
	return readings
		.map(({ project, skills }) => ({ project, skills: skills.filter((skill) => isWaitingToRun(skill.standing)) }))
		.filter(({ skills }) => skills.length > 0);
}
