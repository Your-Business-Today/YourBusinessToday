import { describe, expect, it } from 'vitest';
import { isWaitingForAnotherTask, longTermGoalItems } from './boardItems';
import type { AgendaBoard, BoardGoal, BoardTask } from './agendaBoard';

const task = (id: string, fields: Partial<BoardTask>): BoardTask => ({
	id, projectId: 'ybt', title: id, goalId: 'now', parentTaskId: null, waitsForTaskId: null, status: 'backlog',
	department: 'development', priority: 1, storyPoints: 2, isBuildable: true, createdAt: '2026-11-01T09:00:00Z', ...fields
});
const goal = (id: string, fields: Partial<BoardGoal>): BoardGoal => ({
	id, title: id, horizon: 'current', projectId: 'ybt', status: 'open', ...fields
});
const board = (goals: BoardGoal[], tasks: BoardTask[]): AgendaBoard => ({
	projectNamesById: new Map([['ybt', 'YourBusinessToday']]),
	goalsById: new Map(goals.map((each) => [each.id, each])),
	tasksById: new Map(tasks.map((each) => [each.id, each]))
});
const idsOf = (items: { subjectId: string | null }[]) => items.map(({ subjectId }) => subjectId);

describe('a task that follows another', () => {
	const tasks = [task('blocker', { status: 'in_progress' }), task('finished', { status: 'done' })];
	const onBoard = board([goal('now', {})], tasks);

	it('waits while the task it follows is not done', () => {
		expect(isWaitingForAnotherTask(task('waiting', { waitsForTaskId: 'blocker' }), onBoard)).toBe(true);
	});

	it('is free once the task it follows is done, or when it follows none', () => {
		expect(isWaitingForAnotherTask(task('after', { waitsForTaskId: 'finished' }), onBoard)).toBe(false);
		expect(isWaitingForAnotherTask(task('alone', {}), onBoard)).toBe(false);
	});
});

describe('long term goals to make current', () => {
	it('waits while any active project still has an open current goal', () => {
		const goals = [goal('now', {}), goal('later', { horizon: 'long_term' })];
		expect(longTermGoalItems(board(goals, []))).toEqual([]);
	});

	it('offers each open long term goal once every current goal is met', () => {
		const goals = [goal('now', { status: 'met' }), goal('later', { horizon: 'long_term' })];
		expect(idsOf(longTermGoalItems(board(goals, [])))).toEqual(['later']);
	});
});
