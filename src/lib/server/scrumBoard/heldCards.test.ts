import { describe, expect, it } from 'vitest';
import { scrumBoardOf } from './scrumBoardOf';
import { consideredAs, markOf, now, opus, taskOf } from './scrumBoard.fixtures';
import { departments } from '$lib/data/department';
import { lifecycleSteps } from '$lib/data/lifecycleStep';

describe('what holds a card back from being built', () => {
	const tasks = [
		taskOf('first', 'Read the schedule', departments.development, { isBuildable: true }),
		taskOf('second', 'Price the schedule', departments.development, { isBuildable: true, waitsForTaskId: 'first' }),
		taskOf('finished', 'Draw the form', departments.development, { status: 'done', stagedAt: '2026-11-10T00:00:00Z' }),
		taskOf('freed', 'Save the form', departments.development, { isBuildable: true, waitsForTaskId: 'finished' }),
		taskOf('someday', 'Open a second office', departments.development, { goalId: 'later' }),
		taskOf('part', 'Find the office', departments.development, { parentTaskId: 'someday' }),
		taskOf('now', 'Send the invoice', departments.development, { goalId: 'current' })
	];
	const board = scrumBoardOf({
		projectTasks: tasks,
		marks: new Map([
			['first', consideredAs('first', 'waiting_on_person')],
			['second', consideredAs('second', 'buildable')],
			['now', markOf('now', lifecycleSteps.building)]
		]),
		buildModels: [opus],
		goals: [
			{ id: 'later', horizon: 'long_term' },
			{ id: 'current', horizon: 'current' }
		],
		doneAtByTask: new Map(),
		now
	});
	const cardOf = (id: string) => board.columns.flatMap((column) => column.cards).find((card) => card.id === id);

	it.each([
		['waits for an unfinished task', 'second', { waitsForTitle: 'Read the schedule', isLongTerm: false }],
		['waits for a finished task', 'freed', { waitsForTitle: null, isLongTerm: false }],
		['waits for nothing', 'first', { waitsForTitle: null, isLongTerm: false }],
		['counts toward a long term goal', 'someday', { waitsForTitle: null, isLongTerm: true }],
		['is part of a task under a long term goal', 'part', { waitsForTitle: null, isLongTerm: true }],
		['counts toward a current goal', 'now', { waitsForTitle: null, isLongTerm: false }],
		['was last considered and left waiting on a person', 'first', { leftAs: 'waiting on a person' }],
		['was last considered and found buildable', 'second', { leftAs: null }],
		['has moved on since it was considered', 'now', { leftAs: null }],
		['no AI has touched', 'freed', { leftAs: null }]
	])('a task that %s', (_case, id, held) => {
		expect(cardOf(id)).toMatchObject(held);
	});
});
