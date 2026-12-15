import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const pm = 'pm@made-up.example';
const keptMoment = (day: string) => `${day}T09:00:00.0000000+00:00`;

/** The made-up to-do whose page the agreements open. */
export const madeUpTodoId = 'mu-todo-2';

const madeUpTodo = (todoId: string, number: string, title: string, more: Record<string, string>) => ({
	TodoItemId: todoId,
	ProjectId: alderRowId,
	Number: number,
	Title: title,
	Notes: '',
	AssigneeRole: '5',
	AssigneePersonEmail: '',
	CreatedByEmail: pm,
	IsComplete: 'false',
	CreatedAt: keptMoment('2026-10-01'),
	DueAt: '',
	CompletedAt: '',
	StartedAt: '',
	StartedByEmail: '',
	ClosedAsNotRequiredAt: '',
	Section: '',
	AboutRecordType: '',
	AboutRecordId: '',
	...more
});

const todoTables: MadeUpExport = {
	DirectoryUsers: [{ Email: pm, DisplayName: 'Pat Madeup' }],
	TodoItems: [
		madeUpTodo('mu-todo-1', '1', 'Made-up renew the insurance', { ProjectId: '', AssigneeRole: '13', DueAt: keptMoment('2026-11-01') }),
		madeUpTodo(madeUpTodoId, '2', 'Made-up book the scaffold strike', {
			Notes: 'Made-up ring the scaffolder before Friday.',
			AssigneePersonEmail: pm,
			StartedAt: keptMoment('2026-10-02'),
			StartedByEmail: pm,
			DueAt: keptMoment('2026-12-20')
		}),
		madeUpTodo('mu-todo-3', '3', 'Made-up order the skip', { IsComplete: 'true', CompletedAt: keptMoment('2026-10-03') }),
		madeUpTodo('mu-todo-4', '4', 'Made-up second site visit', { IsComplete: 'true', CompletedAt: keptMoment('2026-10-04'), ClosedAsNotRequiredAt: keptMoment('2026-10-04') })
	],
	TodoTasks: [
		{ TodoTaskId: 'mu-task-1', TodoItemId: madeUpTodoId, Title: 'Made-up ask for a date', Position: '1', IsDone: 'true', DoneAt: keptMoment('2026-10-02'), DoneByEmail: pm, CreatedByEmail: pm, CreatedAt: keptMoment('2026-10-01') },
		{ TodoTaskId: 'mu-task-2', TodoItemId: madeUpTodoId, Title: 'Made-up tell the neighbours', Position: '2', IsDone: 'false', DoneAt: '', DoneByEmail: '', CreatedByEmail: pm, CreatedAt: keptMoment('2026-10-01') }
	],
	TodoItemActivities: [
		{ TodoItemActivityId: 'mu-activity-1', TodoItemId: madeUpTodoId, Kind: '2', Summary: 'Made-up rang the scaffolder, no answer', ActorEmail: pm, OccurredAt: keptMoment('2026-10-02') }
	],
	TodoItemLinks: [{ TodoItemLinkId: 'mu-link-1', TodoItemAId: 'mu-todo-3', TodoItemBId: madeUpTodoId, LinkedByEmail: pm }]
};

/** The archive's project keeping a made-up export with a company-wide to-do and three on Alder Row, one with its checklist, timeline and a link. */
export function jbbArchiveTodosHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...todoTables });
}
