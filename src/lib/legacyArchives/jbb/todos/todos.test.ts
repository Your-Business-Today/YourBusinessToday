import { describe, expect, it } from 'vitest';
import { archivedTodoOf } from './archivedTodos';
import { linkedTodosOf, todoActivityOf, todoTasksOf } from './todoDetail';
import { todoPaneAskedFor, todoPaneTabsOf, todosOnPane } from './todoPanes';
import { TodoStates } from './todoWords';

const staffNames = (stamp: string) => (stamp === 'pat@made-up.example' ? 'Pat' : stamp);
const reading = { staffNames, projectNames: new Map([['p', 'Alder Row']]), exportBuiltAt: '2026-12-10T09:00:00Z' };
const todo = (fields: Record<string, string>) => archivedTodoOf({ TodoItemId: 't', ProjectId: 'p', Number: '7', IsComplete: 'false', ...fields }, reading);

describe('the to-do archive', () => {
	it('reads a to-do as the portal showed it', () => {
		const read = todo({ AssigneeRole: '5', AssigneePersonEmail: 'pat@made-up.example', DueAt: '2026-12-01T00:00:00Z' });
		expect(read.reference).toBe('TODO-0007');
		expect(read.scope).toBe('Alder Row');
		expect(read.assignee).toBe('Site manager · Pat');
		expect(read.state).toBe(TodoStates.open);
		expect(read.isOverdue).toBe(true);
		expect(read.href).toBe('/archive/jbb/todos/t');
	});

	it('reads each state from its stamps, and a to-do with no project as company-wide', () => {
		expect(todo({ StartedAt: '2026-10-01' }).state).toBe(TodoStates.inProgress);
		expect(todo({ IsComplete: 'true', CompletedAt: '2026-10-01' }).state).toBe(TodoStates.done);
		expect(todo({ IsComplete: 'true', ClosedAsNotRequiredAt: '2026-10-01' }).state).toBe(TodoStates.notRequired);
		expect(todo({ ProjectId: '' }).scope).toBe('Company-wide');
	});

	it('lists each status tab with its count, Open when the address names none', () => {
		const todos = [todo({}), todo({ IsComplete: 'true' }), todo({ IsComplete: 'true', ClosedAsNotRequiredAt: '2026-10-01' })];
		expect(todoPaneAskedFor(new URL('https://x.example/todos?status=nonsense'))).toBe('open');
		expect(todoPaneTabsOf('/todos', todos).map(({ count }) => count)).toEqual([1, 1, 1, 3]);
		expect(todosOnPane(todos, 'done')).toHaveLength(1);
	});

	it('reads the checklist in order, the timeline newest first and links either way round', () => {
		const tasks = todoTasksOf([{ Title: 'b', Position: '2' }, { Title: 'a', Position: '1', IsDone: 'true', DoneByEmail: 'pat@made-up.example' }], staffNames);
		expect(tasks.map(({ title }) => title)).toEqual(['a', 'b']);
		expect(tasks[0].doneText).toBe('by Pat');
		const activity = todoActivityOf([{ Kind: '2', OccurredAt: '2026-10-01' }, { Kind: '7', OccurredAt: '2026-10-02' }], staffNames);
		expect(activity.map(({ kindName }) => kindName)).toEqual(['Completed', 'Chased']);
		const other = todo({ TodoItemId: 'u' });
		expect(linkedTodosOf([{ TodoItemAId: 'u', TodoItemBId: 't' }], 't', [todo({}), other])).toEqual([other]);
	});
});
