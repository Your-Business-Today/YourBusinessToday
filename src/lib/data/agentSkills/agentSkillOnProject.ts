import type { AgentSkillCadence } from './agentSkillCadence';
import type { AgentSkillStanding } from './agentSkillStanding';

/** One run of an agent skill on a project, as agent_skill_runs keeps it. */
export type AgentSkillRun = {
	id: string;
	projectId: string;
	skillKey: string;
	outcome: string;
	reportUrl: string;
	needsAttention: boolean;
	runByName: string;
	runAt: string;
};

/** One change of how often a project expects a skill, as agent_skill_cadences keeps it. */
export type AgentSkillCadenceChange = {
	projectId: string;
	skillKey: string;
	cadence: AgentSkillCadence;
	setByName: string;
	setAt: string;
};

/** A skill as one project sees it: how often it is expected, its last run and where that leaves it. */
export type AgentSkillOnProject = {
	key: string;
	title: string;
	purpose: string;
	cadence: AgentSkillCadence;
	cadenceSetBy: string;
	cadenceSetAt: string | null;
	lastRun: AgentSkillRun | null;
	standing: AgentSkillStanding;
	runPrompt: string;
};
