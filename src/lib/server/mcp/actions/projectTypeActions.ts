import { noSuchProject } from './describeProject';
import { objectSchema, readText, textField } from '../actionTypes';
import { reachableProject } from '../projectAccess';
import { getAllProjectTypes } from '$lib/server/projectTypes/getAllProjectTypes';
import { makeReferenceOfType } from '$lib/server/projectTypes/projectTypeCommands';
import { describeProjectType } from '$lib/data/projectTypes/projectTypeWords';
import type { McpAction } from '../actionTypes';
import type { ProjectType } from '$lib/data/projectTypes/projectType';

export const projectTypeActions: McpAction[] = [
	{
		name: 'list_project_types',
		area: 'projects',
		audience: 'everyone',
		isWrite: false,
		summary: 'every project type, such as customer portal, with its key and the reference project whose copy wins when two products of the type disagree',
		guidance:
			'A project’s type is set with update_project_details (projectType, the key given here), and list_projects narrows to one type. ' +
			'The live products of a type are the truth: there is no template between them.',
		inputSchema: objectSchema({}),
		run: async (caller) => {
			const types = await getAllProjectTypes(caller.supabase);
			if (types.length === 0) return 'There are no project types yet.';
			return ['Project types:', ...types.map(projectTypeLine)].join('\n');
		}
	},
	{
		name: 'make_project_type_reference',
		area: 'projects',
		audience: 'staff',
		isWrite: true,
		summary: 'make a project the reference of its type: the product whose copy wins when two products of the type disagree',
		inputSchema: objectSchema({ projectId: textField('The project id; it must already have a type') }, ['projectId']),
		run: async (caller, input) => {
			const project = await reachableProject(caller, readText(input, 'projectId'));
			if (project === null) return noSuchProject;
			const refusal = await makeReferenceOfType(caller.supabase, project);
			if (refusal !== null) return refusal;
			return `${project.name} is now the reference of its type.`;
		}
	}
];

function projectTypeLine(type: ProjectType): string {
	return `- ${describeProjectType(type)} (key: ${type.key})`;
}
