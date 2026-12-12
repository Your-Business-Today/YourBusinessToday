import { describe, expect, it } from 'vitest';
import { describePickMoreRun, describePickMoreStart } from './pickMoreRunLine';
import type { BackgroundRun } from '../backgroundRuns/backgroundRun';

const reading: BackgroundRun = { startedAt: '2026-12-12T09:00:00Z', isRunning: true, hasStopped: false, rowsWritten: 0, stage: 'reading', note: '', secondsRunning: 75 };

describe('describePickMoreRun', () => {
	it('says how long a run has gone and that it is reading', () => {
		expect(describePickMoreRun(reading)).toBe('Picking more, 1:15 in: reading accounts from Companies House…');
	});

	it('says how many companies were read once it is picking', () => {
		expect(describePickMoreRun({ ...reading, stage: 'picking', rowsWritten: 44, secondsRunning: 9 })).toBe("Picking more, 0:09 in: read 44 companies' accounts, now picking from them…");
	});

	it('says how the last pick ended', () => {
		expect(describePickMoreRun({ ...reading, isRunning: false, stage: 'finished', note: '2 new firms picked.' })).toBe('Last pick: 2 new firms picked.');
	});

	it('says a pick cut off part way can be carried on', () => {
		expect(describePickMoreRun({ ...reading, isRunning: false, hasStopped: true })).toBe('The last pick stopped part way. Press Pick more now to carry on.');
	});

	it('says nothing of a pick over an hour old, or of none', () => {
		expect(describePickMoreRun({ ...reading, isRunning: false, note: 'old', secondsRunning: 7200 })).toBeNull();
		expect(describePickMoreRun(null)).toBeNull();
	});
});

describe('describePickMoreStart', () => {
	it('says a second press started nothing', () => {
		expect(describePickMoreStart('alreadyRunning')).toContain('already running');
		expect(describePickMoreStart('started')).toContain('in the background');
	});
});
