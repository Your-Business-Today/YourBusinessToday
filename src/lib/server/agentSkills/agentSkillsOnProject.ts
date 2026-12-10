import { agentSkillCadences } from '$lib/data/agentSkills/agentSkillCadence';
import { standingOf } from '$lib/data/agentSkills/agentSkillStanding';
import { agentSkills } from './agentSkills';
import { agentSkillRunPrompt } from './agentSkillRunPrompt';
import type { AgentSkill } from './agentSkill';
import type { AgentSkillCadenceChange, AgentSkillOnProject, AgentSkillRun } from '$lib/data/agentSkills/agentSkillOnProject';
import type { Project } from '$lib/server/projects/projectRecord';

/** What is known about one project's skills: every cadence change and every run, newest first, of any project. */
export type AgentSkillHistory = { cadenceChanges: AgentSkillCadenceChange[]; runs: AgentSkillRun[] };

/** Each registered skill as the project sees it: the latest cadence set, else the skill's own where it fits; the latest run. */
export function agentSkillsOnProject(project: Project, history: AgentSkillHistory, now: Date): AgentSkillOnProject[] {
	return agentSkills.map((skill) => skillOnProject(skill, project, history, now));
}

function skillOnProject(skill: AgentSkill, project: Project, history: AgentSkillHistory, now: Date): AgentSkillOnProject {
	const isThisSkillHere = (record: { projectId: string; skillKey: string }) => record.projectId === project.id && record.skillKey === skill.key;
	const latestChange = history.cadenceChanges.find(isThisSkillHere) ?? null;
	const lastRun = history.runs.find(isThisSkillHere) ?? null;
	const cadence = latestChange?.cadence ?? startingCadenceOn(skill, project);
	return {
		key: skill.key,
		title: skill.title,
		purpose: skill.purpose,
		cadence,
		cadenceSetBy: latestChange?.setByName ?? '',
		cadenceSetAt: latestChange?.setAt ?? null,
		lastRun,
		standing: standingOf(cadence, lastRun?.runAt ?? null, now),
		runPrompt: agentSkillRunPrompt(skill, project)
	};
}

function startingCadenceOn(skill: AgentSkill, project: Project) {
	if (skill.isExpectedOn(project)) return skill.startingCadence;
	return agentSkillCadences.off;
}
