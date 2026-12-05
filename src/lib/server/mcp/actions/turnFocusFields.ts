import { canReachProject, noReachableProject } from '../projectAccess';
import { companyScopeFields } from './companyScopeField';
import { readCompanyScope } from '../companyScopeAccess';
import { readOptionalText, textField } from '../actionTypes';
import type { AgendaFocus } from '$lib/server/agent/agendaOrder';
import type { McpCaller } from '../resolveMcpCaller';

/** What narrows the conversation, as next_turn and answer_turn both take it. */
export const turnFocusFields = {
	projectId: textField('Talk only about this project, as list_projects gives it'),
	bugsOnly: { type: 'boolean', description: 'True to raise only bugs' },
	...companyScopeFields
};

/** The focus as sent, or a refusal when the project or the company is not one the caller can reach. */
export async function readTurnFocus(caller: McpCaller, input: Record<string, unknown>): Promise<AgendaFocus | string> {
	const projectId = readOptionalText(input, 'projectId');
	if (projectId !== null && !canReachProject(caller, projectId)) return noReachableProject;
	const companyScope = await readCompanyScope(caller, input);
	if (typeof companyScope === 'string') return companyScope;
	const isBugsOnly = input.bugsOnly === true || input.bugsOnly === 'true';
	return { projectId, isBugsOnly, companyScope };
}
