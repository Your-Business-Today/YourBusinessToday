import type { AgentSkill } from './agentSkill';

type NamedProject = { id: string; name: string };

/** The few lines Copy prompt puts on the clipboard, to paste into any Claude that has the YBT connector. */
export function agentSkillRunPrompt(skill: AgentSkill, project: NamedProject): string {
	return (
		`Run the ${skill.title} on ${project.name} (YBT project id ${project.id}). ` +
		`Call run_read_action with read_agent_skill, the key ${skill.key} and that projectId, and follow every line of what it answers.`
	);
}
