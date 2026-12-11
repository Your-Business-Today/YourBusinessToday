/** What every agent skill action tells a Claude about agent skills as a whole. */
export const agentSkillGuidance =
	'Agent skills are written prompts a Claude runs against one project; the project’s Agent skills tab shows each with its ' +
	'last run and whether it is overdue. To run one, read_agent_skill with its key and the projectId and follow every line. ' +
	'Record a run with record_agent_skill_run only when the skill’s work is finished and the person has seen what it made: ' +
	'the record is what the project shows as its last run, and it cannot be changed afterwards. Change how often a project ' +
	'expects a skill with set_agent_skill_cadence only on the person’s yes.';
