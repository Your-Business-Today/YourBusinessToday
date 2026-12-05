import { formatBritishDate } from '$lib/data/britishDate';
import { todoStatusLabels } from '$lib/data/todo';
import type { Todo } from '$lib/server/todos/todoRecord';

export const noTodos = 'No to-dos.';

/** One to-do on one line: what, its state and due day, the task it serves or the company it carries, and its id. */
export function todoLine(todo: Todo): string {
	const due = todo.dueDate === null ? '' : `, due ${formatBritishDate(todo.dueDate)}`;
	const state = `${todoStatusLabels[todo.status]}${due}`;
	return `- ${todo.title} — ${state}${servesNote(todo)}${companyNote(todo)} (to-do id: ${todo.id})`;
}

/** The company a to-do on no project carries, said after it, or nothing when it carries none. */
export function companyNote(todo: Todo): string {
	const { organisationName } = todo;
	if (organisationName === null) return '';
	return `, at ${organisationName}`;
}

export function describeTodos(todos: Todo[]): string[] {
	if (todos.length === 0) return [noTodos];
	return todos.map(todoLine);
}

function servesNote(todo: Todo): string {
	if (todo.taskTitle === null) return '';
	const project = todo.projectName === null ? '' : ` on ${todo.projectName}`;
	return `, for "${todo.taskTitle}"${project} (task id: ${todo.taskId})`;
}
