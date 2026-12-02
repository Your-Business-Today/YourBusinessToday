import { describe, expect, it } from 'vitest';
import { countBugsByCause } from './bugCauseCounts';
import { unclassedCauseName } from '$lib/data/bugCausePeriod';
import type { BugCauseRow } from './bugCauseRows';

const now = new Date('2026-12-01T12:00:00Z');
const classes = [
	{ id: 'data', projectId: 'project', name: 'Data shape', description: '' },
	{ id: 'copy', projectId: 'project', name: 'Copied logic', description: '' }
];

function bug(causeClassId: string | null, createdAt: string): BugCauseRow {
	return { id: `${causeClassId}-${createdAt}`, title: 'FIX: something', branchName: '', status: 'done', causeClassId, createdAt, stagedAt: null };
}

const bugs = [bug('data', '2026-11-25T00:00:00Z'), bug('data', '2026-06-01T00:00:00Z'), bug(null, '2026-11-30T00:00:00Z')];

describe('bugs counted by cause', () => {
	it('counts only the bugs raised in the period, with the unclassed last', () => {
		expect(countBugsByCause(bugs, classes, 30, now)).toEqual([
			{ name: 'Data shape', count: 1 },
			{ name: 'Copied logic', count: 0 },
			{ name: unclassedCauseName, count: 1 }
		]);
	});

	it('counts every bug for all time', () => {
		expect(countBugsByCause(bugs, classes, null, now)[0]).toEqual({ name: 'Data shape', count: 2 });
	});
});
