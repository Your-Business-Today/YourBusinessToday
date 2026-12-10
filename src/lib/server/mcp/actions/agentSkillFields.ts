import { agentSkillCadenceOrder } from '$lib/data/agentSkills/agentSkillCadence';
import { agentSkillRunLimits } from '$lib/data/agentSkills/agentSkillRunRules';
import { everyAgentSkillKey } from '$lib/server/agentSkills/agentSkills';
import { textField } from '../actionTypes';

export const projectIdField = textField('The project id, as list_projects gives it');
export const skillKeyField = textField(`The agent skill, one of: ${everyAgentSkillKey.join(', ')}`);
export const outcomeField = textField(`How the project stands and the main thing to do, in one line of at most ${agentSkillRunLimits.longestOutcome} characters, with no people's names`);
export const reportUrlField = textField(`The full https:// link to the report the run made, at most ${agentSkillRunLimits.longestReportUrl} characters`);
export const needsAttentionField = { type: 'boolean', description: 'true when the run found something that needs attention, such as drift or failing automation' };
export const cadenceField = textField(`How often the project expects the skill, one of: ${agentSkillCadenceOrder.join(', ')}`);
