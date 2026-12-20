import { attachmentLines } from './describeAttachments';
import { taskTodoLines } from './describeTaskTodos';
import { describeTaskEmails } from './describeFiledEmails';
import { taskFamilyLines } from './describeTaskFamily';
import { taskAutocompleteLine } from './autocompleteTelling';
import { buildableLine, complexityLine, storyLine } from './describeTaskWork';
import { branchLine } from './describeBranch';
import { fixCauseLines } from './repeatFixLines';
import { repositoryLine } from './describeRepository';
import { lifecycleLines, workLeftLine } from './describeLifecycle';
import { checklistLines, criterionLines } from './describeTaskPlan';
import { sequenceLines } from './describeSequence';
import { accountNameLookup } from '$lib/data/accountNames';
import { goalHorizonLabels } from '$lib/data/goalHorizon';
import { supportTaskKind, taskKindLabels, taskStatusLabelFor } from '$lib/data/taskKind';
import { threadLines } from './describeMessages';
import { departmentLine } from '$lib/data/department';
import { designReviewLine } from '$lib/data/designReview';
import type { loadTaskWorkspace } from '$lib/server/projects/loadTaskWorkspace';
import type { Goal } from '$lib/server/goals/goalRecord';
import type { ProjectTask } from '$lib/server/projects/taskRecord';

export type TaskWorkspace = NonNullable<Awaited<ReturnType<typeof loadTaskWorkspace>>>;

export const noSuchTask = 'No task has that id. Call read_task_queue or read_project to find it.';

export function describeTask(workspace: TaskWorkspace, isStaff: boolean): string {
	const { task, project } = workspace;
	return [
		headline(workspace),
		`Project: ${project.name} (id: ${project.id})`,
		departmentLine(task.department),
		repositoryLine(project),
		priorityLine(task),
		...taskFamilyLines(workspace),
		`Goal: ${goalTitle(workspace)}. Due: ${task.dueDate ?? 'no date set'}.`,
		raisedByLine(workspace),
		teamLine(workspace),
		storyLine(task), ...fixCauseLines(workspace.fixCause),
		designReviewLine(task.designReview ?? null),
		complexityLine(task),
		branchLine(task),
		taskAutocompleteLine(task.autocompleteSetting, goalOf(workspace)?.isAutocomplete ?? null, isStaff),
		...sequenceLines(workspace.sequence),
		task.details === '' ? 'No details written yet.' : `Details: ${task.details}`,
		...criterionLines(workspace.criteria),
		...checklistLines(workspace.checklists),
		...attachmentLines(workspace.attachments, workspace.people),
		...taskTodoLines(workspace.todos, workspace.people),
		...describeTaskEmails(workspace.filedEmails),
		...lifecycleLines(workspace.lifecycleSteps),
		...threadLines(workspace.messages, workspace.accounts)
	]
		.filter((line) => line !== null)
		.join('\n');
}

function headline({ task, lifecycleSteps }: TaskWorkspace): string {
	const status = taskStatusLabelFor(task.kind, task.status);
	const progress = `${task.storyPoints} points, ${task.completionPercent}% done`;
	const title = `${task.title} — ${taskKindLabels[task.kind]} task, ${status}, ${progress} (id: ${task.id})`;
	const workLeft = workLeftLine(lifecycleSteps);
	return workLeft === null ? title : `${title}\n${workLeft}`;
}

function priorityLine(task: ProjectTask): string {
	const marked = task.isPriority ? ' Marked as priority.' : '';
	if (task.parentTaskId !== null) return `Priority ${task.priority} among the subtasks of its parent.${marked}`;
	const queuePosition = task.globalPriority === null ? '' : `; position ${task.globalPriority} in the owner\u2019s queue`;
	return `Priority ${task.priority} among the project\u2019s top level tasks${queuePosition}.${marked}`;
}

function goalOf(workspace: TaskWorkspace): Goal | null {
	const { goals, task } = workspace;
	return goals.find((candidate) => candidate.id === task.goalId) ?? null;
}

function goalTitle(workspace: TaskWorkspace): string {
	const goal = goalOf(workspace);
	if (goal === null) return 'none';
	return `${goal.title} (${goalHorizonLabels[goal.horizon].toLowerCase()} goal, id: ${goal.id})`;
}

function raisedByLine(workspace: TaskWorkspace): string | null {
	const task = workspace.task;
	if (task.kind !== supportTaskKind) return null;
	const raiser = accountNameLookup(workspace.accounts)(task.createdBy);
	if (task.resolution === '') return `Raised by ${raiser}; awaiting our answer.`;
	return `Raised by ${raiser}. Resolution: ${task.resolution}`;
}

function teamLine(workspace: TaskWorkspace): string {
	const names = workspace.people
		.filter((person) => workspace.assigneeIds.includes(person.id))
		.map((person) => person.name);
	const assignees = names.length === 0 ? 'nobody' : names.join(', ');
	const roleNames = workspace.roles;
	const roles = roleNames.length === 0 ? 'none named' : roleNames.join(', ');
	return `Assigned to ${assignees}. Roles: ${roles}.`;
}
