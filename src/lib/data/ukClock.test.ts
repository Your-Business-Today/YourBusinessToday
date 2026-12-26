import { describe, expect, it } from 'vitest';
import { momentOnUkClock, ukClockAt, ukMidnightOf } from './ukClock';

describe('ukClockAt', () => {
	it('reads a summer moment an hour ahead of UTC', () => {
		expect(ukClockAt(new Date('2026-07-01T17:30:00Z'))).toEqual({ date: '2026-07-01', time: '18:30' });
	});

	it('reads a winter moment on UTC, and midnight as 00:00', () => {
		expect(ukClockAt(new Date('2026-12-01T18:30:00Z'))).toEqual({ date: '2026-12-01', time: '18:30' });
		expect(ukClockAt(new Date('2026-12-01T00:00:00Z'))).toEqual({ date: '2026-12-01', time: '00:00' });
	});

	it('rolls the date with the UK clock, not the UTC one', () => {
		expect(ukClockAt(new Date('2026-07-01T23:30:00Z'))).toEqual({ date: '2026-07-02', time: '00:30' });
	});
});

describe('momentOnUkClock', () => {
	it('reads a summer time an hour behind on UTC', () => {
		expect(momentOnUkClock({ date: '2026-07-01', time: '18:30' })?.toISOString()).toBe('2026-07-01T17:30:00.000Z');
	});

	it('reads a winter time as UTC', () => {
		expect(momentOnUkClock({ date: '2026-12-01', time: '09:00' })?.toISOString()).toBe('2026-12-01T09:00:00.000Z');
	});

	it('has no moment for a time the clocks going forward skip', () => {
		expect(momentOnUkClock({ date: '2027-03-28', time: '01:30' })).toBeNull();
	});
});

describe('ukMidnightOf', () => {
	it('begins a summer day at eleven the night before on UTC, and a winter day at midnight', () => {
		expect(ukMidnightOf('2026-07-01')).toBe('2026-06-30T23:00:00.000Z');
		expect(ukMidnightOf('2026-12-01')).toBe('2026-12-01T00:00:00.000Z');
	});
});
