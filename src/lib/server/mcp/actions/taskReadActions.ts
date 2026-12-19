import { reachableTask } from '../projectAccess';
import { describeTask, noSuchTask } from './describeTask';
import { describeQueue, queueLine, queueProjectIds } from './describeQueue';
import { getGlobalTaskPage } from '$lib/server/projects/getGlobalTaskPage';
import { getAssignedTasks } from '$lib/server/projects/getAssignedTasks';
import { loadTaskWorkspace } from '$lib/server/projects/loadTaskWorkspace';
import { objectSchema, readText, textField } from '../actionTypes';
import { getLifecycleMarks } from '$lib/server/lifecycle/getLifecycleMarks';
import type { McpAction } from '../actionTypes';

const firstPageNumber = 1;

export const taskReadActions: McpAction[] = [
	{
		name: 'read_task_queue',
		area: 'tasks',
		audience: 'everyone',
		isWrite: false,
		summary:
			'your queue: the top level tasks across the projects you own, in the order they will be worked',
		guidance:
			'Work it from the top. Tasks asked for by the people using a live project come first, ' +
			'then the owner’s own work on live projects, then everything on projects that are ' +
			'scoping or on hold, which waits. A new task joins the end of its band; a task moved by ' +
			'hand stays where it is put.',
		inputSchema: objectSchema({
			pageNumber: { type: 'number', description: 'Which page of twenty, from 1' },
			shouldIncludeDone: { type: 'boolean', description: 'Include tasks already done' }
		}),
		run: async (caller, input) => {
			const taskPage = await getGlobalTaskPage(
				caller.supabase,
				caller.accountId,
				readPageNumber(input.pageNumber),
				input.shouldIncludeDone === true
			);
			if (taskPage.taskCount === 0) return 'Nothing is queued on the projects you own.';
			const marksByTask = await getLifecycleMarks(caller.supabase, queueProjectIds(taskPage));
			return describeQueue(taskPage, marksByTask);
		}
	},
	{
		name: 'read_team_tasks',
		area: 'tasks',
		audience: 'everyone',
		isWrite: false,
		summary: 'the open tasks assigned to you across every project you are on, soonest due first',
		guidance:
			'A task waiting for an earlier step of its sequence says so: do not start it until that ' +
			'step is done — read_task shows the whole sequence.',
		inputSchema: objectSchema({}),
		run: async (caller) => {
			const tasks = await getAssignedTasks(caller.supabase, caller.accountId);
			if (tasks.length === 0) return 'Nothing open is assigned to you on any project.';
			return tasks.map((task, index) => queueLine(task, index + 1)).join('\n');
		}
	},
	{
		name: 'read_task',
		area: 'tasks',
		audience: 'everyone',
		isWrite: false,
		summary:
			'read one task in full with its story, team, criteria, checklists, attachments and comments',
		inputSchema: objectSchema({ taskId: textField('The task id') }, ['taskId']),
		run: async (caller, input) => {
			const task = await reachableTask(caller, readText(input, 'taskId'));
			if (task === null) return noSuchTask;
			const workspace = await loadTaskWorkspace(caller.supabase, task.projectId, task.id);
			if (workspace === null) return noSuchTask;
			return describeTask(workspace, caller.isStaff);
		}
	}
];

function readPageNumber(value: unknown): number {
	const pageNumber = Number(value);
	if (!Number.isInteger(pageNumber) || pageNumber < firstPageNumber) return firstPageNumber;
	return pageNumber;
}
