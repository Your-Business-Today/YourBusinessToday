import { describe, expect, it } from 'vitest';
import { longestBackgroundRunSeconds, standingOf, type LoggedRun } from './backgroundRun';

const startedAt = '2026-12-12T09:00:00.000Z';
const started = Date.parse(startedAt);
const aMinuteLater = started + 60_000;
const pastTheLimit = started + (longestBackgroundRunSeconds + 1) * 1000;
const opened: LoggedRun = { startedAt, finishedAt: null, rowsWritten: 4, resumeMarker: 'reading', note: '' };

describe('standingOf', () => {
	it('reads a run with no finish and no note as still going', () => {
		const standing = standingOf(opened, aMinuteLater);
		expect(standing).toMatchObject({ isRunning: true, hasStopped: false, secondsRunning: 60, stage: 'reading', rowsWritten: 4 });
	});

	it('reads a finished run as finished with its note', () => {
		const finished = { ...opened, finishedAt: '2026-12-12T09:02:00.000Z', note: '3 new firms picked.' };
		expect(standingOf(finished, aMinuteLater)).toMatchObject({ isRunning: false, hasStopped: false, note: '3 new firms picked.' });
	});

	it('reads a run that failed with its reason as stopped', () => {
		const failed = { ...opened, note: 'Companies House answered 502' };
		expect(standingOf(failed, aMinuteLater)).toMatchObject({ isRunning: false, hasStopped: true });
	});

	it('reads a run still open past the door limit as cut off', () => {
		expect(standingOf(opened, pastTheLimit)).toMatchObject({ isRunning: false, hasStopped: true });
	});
});
