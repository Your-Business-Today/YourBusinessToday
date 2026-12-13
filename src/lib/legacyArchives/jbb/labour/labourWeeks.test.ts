import { describe, expect, it } from 'vitest';
import { mondayOf, weekFrom, weekHeadingOf, weekToOpen } from './labourWeeks';

describe('the Labour tab’s weeks', () => {
	it('starts a week on its Monday, Sunday included', () => {
		expect(mondayOf('2026-11-18')).toBe('2026-11-16');
		expect(mondayOf('2026-11-22T10:00:00.0000000+00:00')).toBe('2026-11-16');
		expect(mondayOf('2026-11-16')).toBe('2026-11-16');
		expect(mondayOf('')).toBeNull();
	});

	it('pages a week at a time and heads it as the portal did', () => {
		expect(weekFrom('2026-11-16', -1)).toBe('2026-11-09');
		expect(weekFrom('2026-12-28', 1)).toBe('2027-01-04');
		expect(weekHeadingOf('2026-11-09')).toBe('w/c 09/11/2026');
	});

	it('opens on the week asked for, else the newest day kept', () => {
		expect(weekToOpen('2026-11-11', ['2026-11-19'])).toBe('2026-11-09');
		expect(weekToOpen(null, ['2026-11-10', '2026-11-19'])).toBe('2026-11-16');
		expect(weekToOpen('not a day', [])).toBeNull();
	});
});
