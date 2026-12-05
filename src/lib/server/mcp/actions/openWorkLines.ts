import { departmentLabels, type Department } from '$lib/data/department';
import { taskStatusLabels, type TaskStatus } from '$lib/data/taskStatus';
import type { GlobalTask } from '$lib/server/projects/getGlobalTaskPage';
import type { OpenWorkCount } from '$lib/data/openWorkCount';
import { companyNote } from './describeTodos';
import type { Todo } from '$lib/server/todos/todoRecord';
import type { WaitingQuestion } from '$lib/server/conversations/waitingQuestion';

type ListedWork = { isCaller: boolean; assigned: GlobalTask[]; followUps: GlobalTask[]; named: GlobalTask[]; questions: WaitingQuestion[]; todos: Todo[] };

export function countLines(count: OpenWorkCount, isCaller: boolean): string[] {
	return [
		`- Open tasks assigned to them, their move: ${count.assignedCount}`,
		`- Tasks back with them (an ask of theirs answered, or a job they raised that nobody took): ${count.followUpCount}`,
		`- Open tasks whose title names them, not assigned: ${count.namedCount}`,
		`- Answers to give: ${count.answerCount}`,
		`- Things to set up: ${count.setupCount}`,
		`- ${isCaller ? 'To-dos' : 'To-dos promised on these projects'}: ${count.todoCount}`
	];
}

export function breakdowns(count: OpenWorkCount): string[] {
	if (count.assignedCount + count.followUpCount + count.namedCount === 0) return [];
	const byDepartment = [...count.byDepartment].map(([department, total]) => `${departmentLabels[department as Department]} ${total}`);
	const byStatus = [...count.byStatus].map(([status, total]) => `${taskStatusLabels[status as TaskStatus]} ${total}`);
	const byProject = [...count.byProject].sort((left, right) => right[1] - left[1]).map(([project, total]) => `${project} ${total}`);
	return ['', `Tasks by project: ${byProject.join(', ')}.`, `By department: ${byDepartment.join(', ')}.`, `By status: ${byStatus.join(', ')}.`];
}

/** Every open item, a section for each kind. */
export function listedWork(work: ListedWork): string[] {
	return [
		...listed('Tasks in their name, their move', work.assigned.map(taskLine)),
		...listed('Tasks back with them', work.followUps.map(taskLine)),
		...listed('Tasks whose title names them', work.named.map(taskLine)),
		...listed('Asks waiting on them', work.questions.map(askLine)),
		...listed(work.isCaller ? 'Your to-dos' : 'To-dos they promised on these projects', work.todos.map(openTodoLine))
	];
}

export function openTodoLine(todo: Todo): string {
	const where = todo.taskTitle === null ? '' : `, on "${todo.taskTitle}"`;
	return `${todo.title}${where}${companyNote(todo)} (id: ${todo.id})`;
}

function listed(heading: string, lines: string[]): string[] {
	if (lines.length === 0) return [];
	return ['', `## ${heading} (${lines.length})`, ...lines.map((line) => `- ${line}`)];
}

function taskLine(task: GlobalTask): string {
	return `${task.title} — ${taskStatusLabels[task.status]}, ${departmentLabels[task.department]}, ${task.projectName} (id: ${task.id})`;
}

function askLine(question: WaitingQuestion): string {
	return `${question.subjectTitle}, ${question.projectName} (${question.subjectKind} id: ${question.subjectId})`;
}
