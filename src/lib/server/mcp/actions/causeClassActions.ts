import { addCauseClass, setTaskCauseClass } from '$lib/server/causeClasses/causeClassStore';
import { getCauseClasses } from '$lib/server/causeClasses/getCauseClasses';
import { causeClassLimits, causeClassRefusals, validateNewCauseClass } from '$lib/data/causeClass';
import { namedCauseClass } from '$lib/server/causeClasses/namedCauseClass';
import { isBugTitle } from '$lib/data/developmentKind';
import { noSuchProject } from './describeProject';
import { noSuchTask } from './describeTask';
import { causeClassListing } from './causeClassListing';
import { objectSchema, readText, textField } from '../actionTypes';
import { reachableProject, reachableTask } from '../projectAccess';
import type { McpAction } from '../actionTypes';

const projectIdField = textField('The project id');
const causeClassField = textField('The name of one of the project’s cause classes, as list_cause_classes gives it');

export const causeClassActions: McpAction[] = [
	{
		name: 'list_cause_classes',
		area: 'tasks',
		audience: 'everyone',
		isWrite: false,
		summary: 'a project’s cause classes, what each covers and how many bugs raised in a period carry it',
		inputSchema: objectSchema(
			{ projectId: projectIdField, period: textField('month, quarter, year or all — leave out for quarter') },
			['projectId']
		),
		run: async (caller, input) => {
			const project = await reachableProject(caller, readText(input, 'projectId'));
			if (project === null) return noSuchProject;
			return causeClassListing(caller.supabase, project, readText(input, 'period'));
		}
	},
	{
		name: 'add_cause_class',
		area: 'tasks',
		audience: 'everyone',
		isWrite: true,
		summary: 'add a class of cause to a project’s list, which its FIX tasks are sorted by',
		inputSchema: objectSchema(
			{
				projectId: projectIdField,
				name: textField(`The class’s name, unique on the project — at most ${causeClassLimits.name} characters`),
				description: textField(`What causes it covers — at most ${causeClassLimits.description} characters`)
			},
			['projectId', 'name']
		),
		run: async (caller, input) => {
			const project = await reachableProject(caller, readText(input, 'projectId'));
			if (project === null) return noSuchProject;
			const [name, description] = [readText(input, 'name'), readText(input, 'description')];
			const refusal = validateNewCauseClass(name, description, await getCauseClasses(caller.supabase, project.id));
			if (refusal !== null) return refusal;
			await addCauseClass(caller.supabase, project.id, name, description);
			return `"${name}" is now a cause class on ${project.name}.`;
		}
	},
	{
		name: 'set_task_cause_class',
		area: 'tasks',
		audience: 'everyone',
		isWrite: true,
		summary: 'put a FIX task in one of its project’s cause classes',
		inputSchema: objectSchema({ taskId: textField('The task id'), causeClass: causeClassField }, ['taskId', 'causeClass']),
		run: async (caller, input) => {
			const task = await reachableTask(caller, readText(input, 'taskId'));
			if (task === null) return noSuchTask;
			if (!isBugTitle(task.title)) return causeClassRefusals.notABug;
			const causeClass = await namedCauseClass(caller.supabase, task.projectId, readText(input, 'causeClass'));
			if (typeof causeClass === 'string') return causeClass;
			await setTaskCauseClass(caller.supabase, task.id, causeClass.id);
			return `"${task.title}" is in the cause class ${causeClass.name}.`;
		}
	}
];
