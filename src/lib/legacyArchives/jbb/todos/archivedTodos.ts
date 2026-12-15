import { archiveHref } from '../jbbArchiveSite';
import { isKeptTrue, keptDayOf } from '../labour/labourFigures';
import { roleNameOf, TodoStates, type TodoState } from './todoWords';
import type { StaffNames } from '../activity/staffNames';

/** One to-do as the portal's TodoItems table kept it, with the readings its lists and its page showed. */
export type ArchivedTodo = {
	todoId: string;
	number: number;
	reference: string;
	title: string;
	notes: string;
	projectId: string;
	scope: string;
	state: TodoState;
	isClosed: boolean;
	assignee: string;
	raisedBy: string;
	startedBy: string;
	createdAt: string;
	dueAt: string;
	startedAt: string;
	completedAt: string;
	section: string;
	isOverdue: boolean;
	href: string;
};

/** What a to-do is read against: the staff it names, the projects by id, and when the export was built. */
export type TodoReading = { staffNames: StaffNames; projectNames: Map<string, string>; exportBuiltAt: string };

const referenceDigits = 4;
const referencePadding = '0';
const companyWide = 'Company-wide';
const roleAndPersonBreak = ' · ';

/** A to-do from its kept row, referenced TODO-0001 as the portal referenced it. */
export function archivedTodoOf(fields: Record<string, string>, reading: TodoReading): ArchivedTodo {
	const { staffNames } = reading;
	const todoId = fields.TodoItemId ?? '';
	const number = Number(fields.Number ?? '');
	const isClosed = isKeptTrue(fields.IsComplete);
	const dueAt = fields.DueAt ?? '';
	return {
		todoId,
		number,
		reference: `TODO-${String(number).padStart(referenceDigits, referencePadding)}`,
		title: fields.Title ?? '',
		notes: fields.Notes ?? '',
		projectId: fields.ProjectId ?? '',
		scope: scopeOf(fields.ProjectId ?? '', reading.projectNames),
		state: stateOf(fields, isClosed),
		isClosed,
		assignee: assigneeOf(fields, staffNames),
		raisedBy: staffNames(fields.CreatedByEmail ?? ''),
		startedBy: staffNames(fields.StartedByEmail ?? ''),
		createdAt: fields.CreatedAt ?? '',
		dueAt,
		startedAt: fields.StartedAt ?? '',
		completedAt: fields.ClosedAsNotRequiredAt || fields.CompletedAt || '',
		section: fields.Section ?? '',
		isOverdue: !isClosed && dueAt !== '' && keptDayOf(dueAt) < keptDayOf(reading.exportBuiltAt),
		href: archiveHref(`/todos/${todoId}`)
	};
}

/** The to-dos newest raised first, as the portal's list opened. */
export function todosNewestFirst(todos: ArchivedTodo[]): ArchivedTodo[] {
	return [...todos].sort((first, second) => second.number - first.number);
}

function stateOf(fields: Record<string, string>, isClosed: boolean): TodoState {
	const isNotRequired = (fields.ClosedAsNotRequiredAt ?? '') !== '';
	if (isClosed) return isNotRequired ? TodoStates.notRequired : TodoStates.done;
	return (fields.StartedAt ?? '') === '' ? TodoStates.open : TodoStates.inProgress;
}

function scopeOf(projectId: string, projectNames: Map<string, string>): string {
	if (projectId.trim() === '') return companyWide;
	return projectNames.get(projectId) ?? projectId;
}

function assigneeOf(fields: Record<string, string>, staffNames: StaffNames): string {
	const roleName = roleNameOf(fields.AssigneeRole);
	const pinnedTo = (fields.AssigneePersonEmail ?? '').trim();
	const names = [roleName, pinnedTo === '' ? '' : staffNames(pinnedTo)].filter((name) => name !== '');
	return names.join(roleAndPersonBreak);
}
