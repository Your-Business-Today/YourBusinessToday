import { describe, expect, it } from 'vitest';
import { monthFrom, monthHeadingOf, monthToOpen } from './labourMonths';

describe('the labour overview months', () => {
	it('steps a month either side, across a year', () => {
		expect(monthFrom('2026-12', 1)).toBe('2027-01');
		expect(monthFrom('2026-01', -1)).toBe('2025-12');
	});

	it('heads the month as the overview did', () => {
		expect(monthHeadingOf('2026-11')).toBe('November 2026');
	});

	it('opens on the asked month, else the newest day kept, else the export', () => {
		expect(monthToOpen('2026-10', ['2026-11-16'], '2026-12-01')).toBe('2026-10');
		expect(monthToOpen(null, ['2026-10-02', '2026-11-16'], '2026-12-01')).toBe('2026-11');
		expect(monthToOpen(null, [], '2026-12-01T09:00:00Z')).toBe('2026-12');
	});
});
