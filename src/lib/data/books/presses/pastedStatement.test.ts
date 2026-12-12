import { describe, expect, it } from 'vitest';
import { readPastedStatement } from './pastedStatement';

describe('a statement pasted on the Bank page', () => {
	it('reads rows copied from a spreadsheet, tab by tab, leaving out an empty reference', () => {
		expect(readPastedStatement('2026-11-30\tAnthropic\t\t-18.00\t223.87\n')).toEqual([
			{ date: '2026-11-30', counterparty: 'Anthropic', amount: -18, balanceAfter: 223.87 }
		]);
	});

	it('reads comma separated rows with a reference and no balance', () => {
		expect(readPastedStatement('2026-11-29,Acme Ltd,INV-0042,250')).toEqual([{ date: '2026-11-29', counterparty: 'Acme Ltd', reference: 'INV-0042', amount: 250 }]);
	});

	it('refuses an amount that is not a number written to two places, naming the row', () => {
		expect(readPastedStatement('2026-11-30,A,,12\n2026-11-30,B,,£1,000')).toMatch(/^Row 2/);
		expect(readPastedStatement('2026-11-30,A,,12.345')).toMatch(/not a number/);
	});

	it('refuses a row short of its columns', () => {
		expect(readPastedStatement('2026-11-30,A,12')).toMatch(/^Row 1 has 3 columns/);
	});
});
