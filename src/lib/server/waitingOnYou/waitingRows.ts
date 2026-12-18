import { documentsHrefOf } from '$lib/projectDocuments/documentOwner';
import { excerpt, whatsNewSentence } from '$lib/server/mcp/actions/describeOwedTasks';
import { formatBritishDate } from '$lib/data/britishDate';
import { goalPathOf, organisationPathOf, projectPathOf, taskPathOf } from '$lib/data/workPaths';
import { taskStatusLabels } from '$lib/data/taskStatus';
import { todoStatusLabels } from '$lib/data/todo';
import type { GlobalTask } from '$lib/server/projects/getGlobalTaskPage';
import type { InputWaiting } from '$lib/server/mcp/actions/describeInputWaiting';
import type { OwedTasks } from '$lib/server/mcp/actions/owedTasks';
import type { SaidToYou } from '$lib/server/saidToYou/saidToYouRecord';
import { saidDetail } from '$lib/server/mcp/actions/describeSaidToYou';
import { seenSubjectKey } from '$lib/data/seenSubjectKey';
import type { TasklessGoal } from '$lib/server/goals/getTasklessGoalsRaisedBy';
import type { Todo } from '$lib/server/todos/todoRecord';
import type { WaitingQuestion } from '$lib/server/conversations/waitingQuestion';
import type { WaitingRow } from '$lib/data/waitingOnYou';

export function tasklessGoalRow(goal: TasklessGoal): WaitingRow {
	const { id, title, projectId, projectName, createdAt } = goal;
	return { key: id, title, href: goalPathOf(projectId, id), place: projectName, detail: `Raised ${formatBritishDate(createdAt)}` };
}

export function askRow(question: WaitingQuestion, askerName: string): WaitingRow {
	const { id, subjectTitle, projectName, createdAt, body } = question;
	const detail = `${askerName}, ${formatBritishDate(createdAt)}: ${excerpt(body)}`;
	return { key: id, title: subjectTitle, href: askSubjectPath(question), place: projectName, detail };
}

export function inputWaitingRow(waiting: InputWaiting): WaitingRow {
	const { requestId, documentTitle, owner, ownerName, askerName, askedAt, question } = waiting;
	const detail = `${askerName}, ${formatBritishDate(askedAt)}: ${excerpt(question)}`;
	return { key: requestId, title: documentTitle, href: documentsHrefOf(owner), place: ownerName, detail };
}

export function saidToYouRow(entry: SaidToYou): WaitingRow {
	const { subjectTitle, projectName } = entry;
	return { key: seenSubjectKey(entry), title: subjectTitle, href: askSubjectPath(entry), place: projectName, detail: saidDetail(entry) };
}

export function todoRow(todo: Todo): WaitingRow {
	const { id, title, status, dueDate } = todo;
	const due = dueDate === null ? '' : `, due ${formatBritishDate(dueDate)}`;
	return { key: id, title, href: todoPath(todo), place: todoPlace(todo), detail: `${todoStatusLabels[status]}${due}` };
}

export function owedTaskRow(task: GlobalTask, owed: OwedTasks): WaitingRow {
	const { id, title, projectId, projectName, status } = task;
	const detail = `${taskStatusLabels[status]}. ${whatsNewSentence(task, owed)}`;
	return { key: id, title, href: taskPathOf(projectId, id), place: projectName, detail };
}

const subjectPaths: Record<WaitingQuestion['subjectKind'], (projectId: string, subjectId: string) => string> = {
	goal: goalPathOf,
	task: taskPathOf
};

function askSubjectPath(subject: Pick<WaitingQuestion, 'subjectKind' | 'subjectId' | 'projectId'>): string {
	const { subjectKind, subjectId, projectId } = subject;
	return subjectPaths[subjectKind](projectId, subjectId);
}

function todoPath(todo: Todo): string | null {
	const { projectId, taskId, organisationId } = todo;
	if (projectId !== null && taskId !== null) return taskPathOf(projectId, taskId);
	if (projectId !== null) return projectPathOf(projectId);
	if (organisationId !== null) return organisationPathOf(organisationId);
	return null;
}

function todoPlace(todo: Todo): string {
	const { taskTitle, projectName, organisationName } = todo;
	if (taskTitle !== null) return `For "${taskTitle}" on ${projectName ?? ''}`;
	return projectName ?? organisationName ?? '';
}
