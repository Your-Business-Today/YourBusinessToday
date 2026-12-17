import { describe, expect, it } from 'vitest';
import { linedUpFirst, readySectionsOf } from './readySections';
import { pipelineStages } from './pipelineStages';
import type { PipelineRow } from './pipelineView';

function rowAt(place: number, isLinedUp: boolean): PipelineRow {
	const ranking = { place, outOf: 4, kindOfBusiness: null, cash: null, averageEmployees: null, fit: null, hasNoteWaiting: false, isLinedUp, sendOn: null };
	return { companyNumber: `0000000${place}`, name: `Firm ${place}`, stage: pipelineStages.readyToSend, line: '', pickedFrom: '', fit: null, ranking };
}

const rows = [rowAt(1, false), rowAt(2, true), rowAt(3, false), rowAt(4, true)];

describe('the two parts of Ready to send', () => {
	it('keeps the lined up emails apart from the drafts, each in ranked order', () => {
		const { linedUp, drafted } = readySectionsOf(rows);
		expect(linedUp.map(({ ranking }) => ranking.place)).toEqual([2, 4]);
		expect(drafted.map(({ ranking }) => ranking.place)).toEqual([1, 3]);
	});

	it('lists the lined up emails first', () => {
		expect(linedUpFirst(rows).map(({ name }) => name)).toEqual(['Firm 2', 'Firm 4', 'Firm 1', 'Firm 3']);
	});
});
