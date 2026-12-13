import { addMeToProject } from '$lib/server/projects/everyProject/addMeToProject';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';

export const addMeToProjectActions: McpAction[] = [
	{
		name: 'add_me_to_project',
		area: 'projects',
		audience: 'admin',
		isWrite: true,
		summary: 'put yourself on any project, as an administrator, at once and with no approval — list_projects shows the ones you are not on',
		inputSchema: objectSchema({ projectId: textField('The project to join, as list_projects gives it') }, ['projectId']),
		run: async (caller, input) => {
			const outcome = await addMeToProject(caller.supabase, caller, readText(input, 'projectId'));
			if ('refusal' in outcome) return outcome.refusal;
			return `You are now on ${outcome.projectName}.`;
		}
	}
];
