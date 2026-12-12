import { describe, expect, it } from 'vitest';
import { describeBackgroundStart } from './backgroundRunAnswer';
import type { BackgroundRun } from './backgroundRun';

const work = { what: 'Picking more firms', readItWith: 'list_picked_prospects with needingEmail true' };
const finishedBefore: BackgroundRun = { startedAt: '2026-12-12T09:00:00Z', isRunning: false, hasStopped: false, rowsWritten: 3, stage: 'finished', note: '3 new firms picked.', secondsRunning: 900 };
const running: BackgroundRun = { ...finishedBefore, isRunning: true, note: '', rowsWritten: 12, secondsRunning: 45 };

describe('describeBackgroundStart', () => {
	it('says the work started in the background, how the run before ended and where to read what it wrote', () => {
		const answer = describeBackgroundStart({ kind: 'started', run: finishedBefore, reason: '' }, work);
		expect(answer).toBe(
			'Picking more firms started in the background; it runs for up to five minutes and nothing waits on it. ' +
				'The run before it finished: 3 new firms picked. ' +
				'In a few minutes list_picked_prospects with needingEmail true says what it wrote; calling this again then says how the run went and starts the next one.'
		);
	});

	it('says a run already going was left alone', () => {
		const answer = describeBackgroundStart({ kind: 'alreadyRunning', run: running, reason: '' }, work);
		expect(answer).toContain('Picking more firms is already running in the background, started 45 seconds ago with 12 written so far, so nothing new was started.');
	});

	it('says a run before that stopped part way did', () => {
		const answer = describeBackgroundStart({ kind: 'started', run: { ...finishedBefore, hasStopped: true, note: 'Companies House answered 502' }, reason: '' }, work);
		expect(answer).toContain('The run before it stopped part way: Companies House answered 502');
	});

	it('says why nothing started', () => {
		expect(describeBackgroundStart({ kind: 'refused', run: null, reason: 'the watch door answered 401' }, work)).toBe('Picking more firms could not start: the watch door answered 401.');
	});
});
