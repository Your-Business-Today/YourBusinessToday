import { describe, expect, it } from 'vitest';
import { describeExportRun, describeExportStart } from './exportRunLine';
import type { BackgroundRun } from '../backgroundRuns/backgroundRun';

const exporting: BackgroundRun = { startedAt: '2026-12-12T09:00:00Z', isRunning: true, hasStopped: false, rowsWritten: 0, stage: '', note: '', secondsRunning: 20 };

describe('the Data tab while an export runs in the background', () => {
	it('says how long it has been packing', () => {
		expect(describeExportRun(exporting)).toBe('Exporting, 20 seconds in: the zips are being packed.');
	});

	it('shows what the finished export carried', () => {
		expect(describeExportRun({ ...exporting, isRunning: false, note: "Acme's data is exported." })).toBe("Acme's data is exported.");
	});

	it('says an export that stopped can be tried again', () => {
		expect(describeExportRun({ ...exporting, isRunning: false, hasStopped: true, note: 'storage refused' })).toBe('The last export stopped part way: storage refused. Press Export everything to try again.');
	});

	it('says a second press started nothing', () => {
		expect(describeExportStart('alreadyRunning')).toContain('nothing new was started');
	});
});
