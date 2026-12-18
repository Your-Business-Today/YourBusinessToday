import { describe, expect, it } from 'vitest';
import { turnDelegation } from './turnDelegation';
import type { AgendaItem } from './agendaItem';
import type { TurnAnswer } from './turnAnswer';

const item = (fields: Partial<AgendaItem>): AgendaItem => ({
	key: 'message:m1', kind: 'information', isBug: false, projectId: 'ybt', projectName: 'YBT', subjectKind: 'task',
	subjectId: 't1', subjectTitle: 'Export', ask: '', askedById: null, since: null, goal: null, taskPriority: null, storyPoints: null, ...fields
});
const answer = (fields: Partial<TurnAnswer>): TurnAnswer => ({
	itemKey: 'message:m1', outcome: 'answered', text: 'Yes', untilDay: null, ...fields
});

describe('where an answer is recorded', () => {
	it('posts an answer on the task the ask is on', () => {
		expect(turnDelegation(item({}), answer({}))).toEqual({
			actionName: 'post_message', input: { taskId: 't1', body: 'Yes' }
		});
	});

	it('posts a promise and work started with what they said', () => {
		const promised = turnDelegation(item({ kind: 'task' }), answer({ outcome: 'promised', text: 'Friday' }));
		expect(promised).toEqual({ actionName: 'post_message', input: { taskId: 't1', body: 'Friday', promise: 'Friday' } });
		const started = turnDelegation(item({ kind: 'task' }), answer({ outcome: 'started', text: 'Half done' }));
		expect(started).toEqual({ actionName: 'post_message', input: { taskId: 't1', body: 'Half done', progress: 'started' } });
	});

	it('ticks a to-do by the id in its key, and needs nothing to put an item off', () => {
		const done = turnDelegation(item({ key: 'todo:d1', kind: 'todo' }), answer({ outcome: 'done', text: null }));
		expect(done).toEqual({ actionName: 'complete_todo', input: { todoId: 'd1' } });
		expect(turnDelegation(item({}), answer({ outcome: 'snoozed', text: null }))).toBeNull();
	});

	it('marks what was said to the person seen on its goal or task, and posts their reply there', () => {
		const said = item({ key: 'said:t1', kind: 'said' });
		expect(turnDelegation(said, answer({ outcome: 'done', text: null }))).toEqual({ actionName: 'mark_said_to_me_seen', input: { taskId: 't1' } });
		expect(turnDelegation(said, answer({}))).toEqual({ actionName: 'post_message', input: { taskId: 't1', body: 'Yes' } });
	});

	it('refuses an answer that has no goal or task to go on', () => {
		expect(turnDelegation(item({ subjectId: null }), answer({}))).toContain('Nothing was recorded');
	});
});
