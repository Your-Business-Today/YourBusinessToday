import { describe, expect, it } from 'vitest';
import { orderAgenda } from './agendaOrder';
import type { AgendaItem } from './agendaItem';

const item = (key: string, fields: Partial<AgendaItem>): AgendaItem => ({
	key, kind: 'information', isBug: false, projectId: 'ybt', projectName: 'YBT', subjectKind: 'task',
	subjectId: key, subjectTitle: key, ask: '', askedById: null, since: '2026-11-01T09:00:00Z', goal: null,
	taskPriority: null, storyPoints: null, ...fields
});

const active = ['ybt', 'pfp', 'carp', 'jbb'];
const everyCompany = { projectIds: active, organisation: null };
const everyFocus = { projectId: null, isBugsOnly: false, companyScope: everyCompany };
const items = [
	item('chase-nigel', { kind: 'chase', projectId: null }),
	item('task-export', { kind: 'task' }),
	item('newer-answer', { since: '2026-11-04T09:00:00Z' }),
	item('older-answer', { since: '2026-10-01T09:00:00Z' }),
	item('bug-task', { kind: 'task', isBug: true, projectId: 'pfp' })
];
const keysOf = (ordered: AgendaItem[]) => ordered.map(({ key }) => key);

describe('the order the agent raises things', () => {
	it('puts every bug first, then the quick answers, then each kind in turn, the longest waiting first', () => {
		const keys = keysOf(orderAgenda(items, everyFocus, new Set(), active));
		expect(keys).toEqual(['bug-task', 'older-answer', 'newer-answer', 'task-export', 'chase-nigel']);
	});

	it('gives the same order however the items arrive', () => {
		const forwards = orderAgenda(items, everyFocus, new Set(), active);
		const backwards = orderAgenda([...items].reverse(), everyFocus, new Set(), active);
		expect(backwards).toEqual(forwards);
	});

	it('leaves out what the person put off', () => {
		expect(keysOf(orderAgenda(items, everyFocus, new Set(['bug-task']), active))).not.toContain('bug-task');
	});

	it('keeps to one project, or to bugs alone, when asked', () => {
		expect(orderAgenda(items, { ...everyFocus, projectId: 'pfp' }, new Set(), active)).toHaveLength(1);
		expect(orderAgenda(items, { ...everyFocus, isBugsOnly: true }, new Set(), active)).toHaveLength(1);
	});

	it('never raises work on a project outside the company the conversation is about', () => {
		const ledgerline = { projectIds: ['pfp'], organisation: { id: 'ledgerline', name: 'Ledgerline Joinery' } };
		const keys = keysOf(orderAgenda(items, { ...everyFocus, companyScope: ledgerline }, new Set(), active));
		expect(keys).toEqual(['bug-task', 'chase-nigel']);
	});

	it('leaves out a promise made on a task that was put off', () => {
		const promise = item('todo:1', { kind: 'promise', subjectId: 'task-9' });
		const kept = orderAgenda([promise, item('todo:2', { kind: 'promise' })], everyFocus, new Set(['task:task-9']), active);
		expect(keysOf(kept)).toEqual(['todo:2']);
	});

	it('raises only current work, never what counts toward a long term goal', () => {
		const parked = item('parked', { goal: { id: 'g-later', title: 'Office chat', horizon: 'long_term' } });
		const live = item('live', { goal: { id: 'g-now', title: 'Launch', horizon: 'current' } });
		const loose = item('loose', { goal: null });
		expect(keysOf(orderAgenda([parked, live, loose], everyFocus, new Set(), active))).toEqual(['live', 'loose']);
	});

	it('chases on the first three active projects with someone to chase, and the fourth once one runs dry', () => {
		const onEach = ['ybt', 'pfp', 'carp', 'jbb'].map((projectId) => item(projectId, { kind: 'chase', projectId }));
		expect(keysOf(orderAgenda(onEach, everyFocus, new Set(), active))).not.toContain('jbb');
		expect(keysOf(orderAgenda(onEach.slice(1), everyFocus, new Set(), active))).toContain('jbb');
	});

	it('leaves out chasing on projects that are not active', () => {
		expect(orderAgenda([item('paused', { kind: 'chase', projectId: 'old' })], everyFocus, new Set(), active)).toHaveLength(0);
	});

	it('raises what the person owes on every project they are on, active or not, first three or not', () => {
		const owed = ['information', 'setup', 'task', 'promise', 'todo'] as const;
		const onHold = owed.map((kind) => item(`${kind}-on-hold`, { kind, projectId: 'old' }));
		const onFourth = item('job-on-fourth', { kind: 'task', projectId: 'jbb' });
		const chasing = ['ybt', 'pfp', 'carp'].map((projectId) => item(`chase-${projectId}`, { kind: 'chase', projectId }));
		const keys = keysOf(orderAgenda([...onHold, onFourth, ...chasing], everyFocus, new Set(), active));
		expect(keys).toEqual(expect.arrayContaining([...onHold.map(({ key }) => key), 'job-on-fourth']));
		expect(keys).toHaveLength(9);
	});

	it('weighs the rest by priority and size blended, the lowest score first', () => {
		const bigTop = item('big-top', { kind: 'chase', taskPriority: 1, storyPoints: 8 });
		const smallLower = item('small-lower', { kind: 'chase', taskPriority: 3, storyPoints: 1 });
		const unsized = item('unsized', { kind: 'chase' });
		const keys = keysOf(orderAgenda([unsized, bigTop, smallLower], everyFocus, new Set(), active));
		expect(keys).toEqual(['small-lower', 'big-top', 'unsized']);
	});

	it('offers a long term goal to make current after everything else', () => {
		const goal = item('goal:g1', { kind: 'goal', isBug: true, goal: { id: 'g1', title: 'KB', horizon: 'long_term' } });
		const keys = keysOf(orderAgenda([goal, item('chase', { kind: 'chase' })], everyFocus, new Set(), active));
		expect(keys).toEqual(['chase', 'goal:g1']);
	});
});
