import { describe, expect, it } from 'vitest';
import { bandCountsOf, cashBands, hasAnyCash, isInBand, rowsInBand } from './cashBands';
import { pipelineStages } from './pipelineStages';

function firmWithCash(name: string, cash: number | null) {
	const ranking = { place: 1, outOf: 1, kindOfBusiness: null, cash, averageEmployees: null, fit: null, hasNoteWaiting: false, isLinedUp: false, sendOn: null };
	return { companyNumber: name, name, stage: pipelineStages.readyToSend, line: '', pickedFrom: '', fit: null, ranking };
}

const [underQuarter, quarterToOne, oneToFive, overFive] = cashBands;
const rows = [firmWithCash('small', 120_000), firmWithCash('middling', 786_000), firmWithCash('large', 4_300_000), firmWithCash('largest', 5_000_000), firmWithCash('unfiled', null)];

describe('the cash bands', () => {
	it('puts each amount in exactly one band, a band holding its floor but not its ceiling', () => {
		expect(isInBand(250_000, underQuarter)).toBe(false);
		expect(isInBand(250_000, quarterToOne)).toBe(true);
		expect(isInBand(5_000_000, oneToFive)).toBe(false);
		expect(isInBand(5_000_000, overFive)).toBe(true);
	});

	it('leaves a firm with no cash filed out of every band', () => {
		expect(cashBands.some((band) => isInBand(null, band))).toBe(false);
	});

	it('shows only the firms in the band picked, and every firm when none is', () => {
		expect(rowsInBand(rows, oneToFive).map((row) => row.name)).toEqual(['large']);
		expect(rowsInBand(rows, null)).toEqual(rows);
	});

	it('counts the firms in each band', () => {
		expect([...bandCountsOf(rows).values()]).toEqual([1, 1, 1, 1]);
		expect(hasAnyCash(rows)).toBe(true);
	});
});
