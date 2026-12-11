import { agentSkills } from '$lib/server/agentSkills/agentSkills';
import type { YbtCommand } from './ybtCommand';

/** The /ybt- command of every agent skill, so a new skill's command arrives with its file. */
export const agentSkillCommands: YbtCommand[] = agentSkills.map((skill) => skill.command);
