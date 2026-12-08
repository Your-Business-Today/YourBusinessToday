import { describe, expect, it } from 'vitest';
import { everyFit, fitChoicesOf, hasAnyFit, rowsOfFit } from './fitFilter';
import { pipelineStages } from './pipelineStages';

function firmOfFit(name: string, fit: number | null) {
	return { companyNumber: name, name, stage: pipelineStages.readyToSend, line: '', pickedFrom: '', fit, ranking: null };
}

const rows = [firmOfFit('first', 5), firmOfFit('second', 1), firmOfFit('third', 5), firmOfFit('fourth', null)];

describe('the Fit filter', () => {
	it('offers every fit from 5 down to 1 after All, each with its count', () => {
		const choices = fitChoicesOf(rows).map(({ label, count }) => `${label} ${count}`);
		expect(choices).toEqual(['All 4', '5 2', '4 0', '3 0', '2 0', '1 1']);
	});

	it('shows only the firms of the fit picked, in the order they came', () => {
		expect(rowsOfFit(rows, 5).map((row) => row.name)).toEqual(['first', 'third']);
		expect(rowsOfFit(rows, 1).map((row) => row.name)).toEqual(['second']);
	});

	it('shows every firm when no fit is picked', () => {
		expect(rowsOfFit(rows, everyFit)).toEqual(rows);
	});

	it('has nothing to narrow when no firm has a fit yet', () => {
		expect(hasAnyFit([firmOfFit('unsummarised', null)])).toBe(false);
		expect(hasAnyFit(rows)).toBe(true);
	});
});
