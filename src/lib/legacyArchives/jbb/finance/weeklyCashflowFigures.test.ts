import { describe, expect, it } from 'vitest';
import { balanceOf, cellAmountOf, cellHeadingOf, signedAmountOf, weekDayOf } from './weeklyCashflowFigures';

describe('the weekly cashflow figures', () => {
	it('writes a cell in whole pounds and nothing as a dash', () => {
		expect(cellAmountOf(12450.4)).toBe('£12,450');
		expect(cellAmountOf(0)).toBe('—');
	});

	it('marks money in with a plus and leaves money out as it is', () => {
		expect(signedAmountOf(1200)).toBe('+£1,200');
		expect(signedAmountOf(-800)).toBe('-£800');
		expect(signedAmountOf(0)).toBe('—');
	});

	it('writes a balance to the penny', () => {
		expect(balanceOf(27574.6)).toBe('£27,574.60');
	});

	it('heads a week by its Monday and a later month by its month', () => {
		expect(cellHeadingOf('2026-10-19T00:00:00Z', false)).toBe('19 Oct');
		expect(cellHeadingOf('2027-01-01T00:00:00Z', true)).toBe('Jan 27');
		expect(weekDayOf('2026-10-19T00:00:00')).toBe('19 Oct 2026');
	});
});
