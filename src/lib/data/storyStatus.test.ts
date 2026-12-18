import { describe, expect, it } from 'vitest';
import { taskStatuses, type TaskStatus } from './taskStatus';
import { storyStatusFromParts } from './storyStatus';

const { backlog, inProgress, onHold, done } = taskStatuses;

type Case = [description: string, story: TaskStatus, parts: TaskStatus[], hasWorkLeft: boolean, expected: TaskStatus | null];

const cases: Case[] = [
	['a story whose last part is done is done', backlog, [done, done], false, done],
	['a story already started is done with its last part', inProgress, [done, done], false, done],
	['a story whose parts are all done but whose own lifecycle names work left starts instead', backlog, [done, done], true, inProgress],
	['a started story with work left on itself stays open', inProgress, [done, done], true, null],
	['a story starts when one of its parts starts', backlog, [inProgress, backlog], false, inProgress],
	['a story starts when a part is kept open after its merge', backlog, [inProgress, inProgress], false, inProgress],
	['a story starts when one part is done and another waits', backlog, [done, backlog], false, inProgress],
	['a story none of whose parts has started stays in the backlog', backlog, [backlog, backlog], false, null],
	['a part on hold does not start its story', backlog, [onHold, backlog], false, null],
	['a started story is never put back in the backlog', inProgress, [backlog, backlog], false, null],
	['a done story whose part is reopened is open again', done, [done, inProgress], false, inProgress],
	['a done story whose parts are all done stays done', done, [done, done], true, null],
	['a story on hold stays where someone put it', onHold, [done, done], false, null],
	['a story with no parts is never moved by them', backlog, [], false, null]
];

describe('a story follows its parts', () => {
	it.each(cases)('%s', (_description, storyStatus, partStatuses, hasWorkLeft, expected) => {
		expect(storyStatusFromParts({ storyStatus, partStatuses, hasWorkLeft })).toBe(expected);
	});
});
