import { formatBritishDateTime } from '$lib/data/britishDate';
import { isKeptTrue } from '../labour/labourFigures';
import { keptDateOf, keptTextOf } from '../variations/variationReadings';
import { activityKindNameOf } from './todoWords';
import type { ArchivedTodo } from './archivedTodos';
import type { StaffNames } from '../activity/staffNames';

/** One line of a to-do's checklist as the portal's TodoTasks table kept it. */
export type ArchivedTodoTask = { taskId: string; title: string; isDone: boolean; doneText: string };

/** One line of a to-do's timeline as the portal's TodoItemActivities table kept it. */
export type ArchivedTodoActivity = { activityId: string; kindName: string; summary: string; actor: string; occurredAt: string };

const noValueMark = '—';

/** The facts the to-do's page showed beside it, each as the portal labelled it. */
export function todoFactsOf(todo: ArchivedTodo): { label: string; value: string }[] {
	return [
		{ label: 'Reference', value: todo.reference },
		{ label: 'Project', value: todo.scope },
		{ label: 'Assigned to', value: keptTextOf(todo.assignee) },
		{ label: 'Section', value: keptTextOf(todo.section) },
		{ label: 'Added by', value: keptTextOf(todo.raisedBy) },
		{ label: 'Added', value: keptDateOf(todo.createdAt) },
		{ label: 'Due', value: keptDateOf(todo.dueAt) },
		{ label: 'Started', value: startedTextOf(todo) },
		{ label: 'Closed', value: keptDateOf(todo.completedAt) }
	];
}

/** The to-do's checklist in the order it was kept. */
export function todoTasksOf(rows: Record<string, string>[], staffNames: StaffNames): ArchivedTodoTask[] {
	const ordered = [...rows].sort((first, second) => Number(first.Position ?? '') - Number(second.Position ?? ''));
	return ordered.map((fields) => {
		const isDone = isKeptTrue(fields.IsDone);
		const doneBy = staffNames(fields.DoneByEmail ?? '');
		return { taskId: fields.TodoTaskId ?? '', title: fields.Title ?? '', isDone, doneText: isDone ? doneTextOf(fields.DoneAt ?? '', doneBy) : '' };
	});
}

/** The to-do's timeline, newest first, each line naming who did it. */
export function todoActivityOf(rows: Record<string, string>[], staffNames: StaffNames): ArchivedTodoActivity[] {
	const lines = rows.map((fields) => ({
		activityId: fields.TodoItemActivityId ?? '',
		kindName: activityKindNameOf(fields.Kind),
		summary: fields.Summary ?? '',
		actor: staffNames(fields.ActorEmail ?? ''),
		occurredAt: fields.OccurredAt ?? ''
	}));
	return lines.sort((first, second) => second.occurredAt.localeCompare(first.occurredAt));
}

/** The other to-dos a kept link ties this one to, either way round. */
export function linkedTodosOf(links: Record<string, string>[], todoId: string, todos: ArchivedTodo[]): ArchivedTodo[] {
	const linkedIds = new Set(links.flatMap(({ TodoItemAId = '', TodoItemBId = '' }) => otherEndOf(TodoItemAId, TodoItemBId, todoId)));
	return todos.filter((todo) => linkedIds.has(todo.todoId));
}

/** A kept moment written as the timeline wrote it. */
export function keptMomentOf(isoMoment: string): string {
	return isoMoment === '' ? noValueMark : formatBritishDateTime(isoMoment);
}

function otherEndOf(firstId: string, secondId: string, todoId: string): string[] {
	if (firstId === todoId) return [secondId];
	if (secondId === todoId) return [firstId];
	return [];
}

function startedTextOf(todo: ArchivedTodo): string {
	if (todo.startedAt === '') return noValueMark;
	const startedOn = keptDateOf(todo.startedAt);
	return todo.startedBy === '' ? startedOn : `${startedOn} by ${todo.startedBy}`;
}

function doneTextOf(doneAt: string, doneBy: string): string {
	const doneOn = doneAt === '' ? '' : keptDateOf(doneAt);
	return [doneOn, doneBy === '' ? '' : `by ${doneBy}`].filter((part) => part !== '').join(' ');
}
