import { describe, expect, it } from 'vitest';
import { entriesDueSoon, outOfDateEntries, standingOf } from './renewalStanding';

const today = '2026-12-12';
const entry = (id: string, expiresOn: string, renewsId: string | null = null, isCleared = false) => ({ id, expiresOn, renewsId, isCleared });

describe('where a row of the register stands', () => {
	it('is current well before its expiry, expiring within 30 days, and expired after it', () => {
		const rows = [entry('far', '2027-06-01'), entry('soon', '2027-01-10'), entry('gone', '2026-12-01')];
		expect(rows.map((row) => standingOf(row, rows, today))).toEqual(['current', 'expiring', 'expired']);
	});

	it('is renewed once a later row names it, and the renewal stands on its own expiry', () => {
		const rows = [entry('old', '2026-12-20'), entry('new', '2027-12-20', 'old')];
		expect(standingOf(rows[0], rows, today)).toBe('renewed');
		expect(standingOf(rows[1], rows, today)).toBe('current');
	});

	it('lists renewed and expired rows to clear, and leaves cleared ones out', () => {
		const rows = [entry('old', '2026-12-20'), entry('new', '2027-12-20', 'old'), entry('gone', '2026-11-01'), entry('done', '2026-10-01', null, true)];
		expect(outOfDateEntries(rows, today).map((row) => row.id)).toEqual(['old', 'gone']);
	});

	it('warns of rows expiring or expired, never of a renewed or cleared one', () => {
		const rows = [entry('old', '2026-12-20'), entry('new', '2027-12-20', 'old'), entry('gone', '2026-11-01'), entry('soon', '2027-01-01'), entry('done', '2026-10-01', null, true)];
		expect(entriesDueSoon(rows, today).map((row) => row.id)).toEqual(['gone', 'soon']);
	});
});
