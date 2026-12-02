import { describe, expect, it } from 'vitest';
import { repeatFixesOf } from './repeatFixes';
import type { BugCauseRow } from './bugCauseRows';

const now = new Date('2026-12-01T12:00:00Z');
const tenDaysAgo = '2026-11-21T12:00:00Z';
const twentyDaysAgo = '2026-11-11T12:00:00Z';

function doneFix(id: string, title: string, overrides: Partial<BugCauseRow> = {}): BugCauseRow {
	return { id, title, branchName: '', status: 'done', causeClassId: null, createdAt: tenDaysAgo, stagedAt: tenDaysAgo, ...overrides };
}

const newFix = { id: 'new', title: 'FIX: invoice total is rounded up twice', branchName: '' };

describe('a FIX raised on an area patched lately', () => {
	it('is flagged with the FIX done on the same area in the last fortnight', () => {
		const earlier = doneFix('earlier', 'FIX: invoice total rounded wrongly');
		expect(repeatFixesOf(newFix, [earlier], now)).toEqual([earlier]);
	});

	it('is matched by the earlier branch when the titles differ', () => {
		const earlier = doneFix('earlier', 'FIX: sums are off on the bill', { branchName: 'fix/invoice-total-rounding' });
		expect(repeatFixesOf(newFix, [earlier], now)).toEqual([earlier]);
	});

	it('is not flagged by a FIX done before the window', () => {
		const earlier = doneFix('earlier', 'FIX: invoice total rounded wrongly', { stagedAt: twentyDaysAgo });
		expect(repeatFixesOf(newFix, [earlier], now)).toEqual([]);
	});

	it('is not flagged by a FIX still open or on another area', () => {
		const open = doneFix('open', 'FIX: invoice total rounded wrongly', { status: 'in_progress' });
		const elsewhere = doneFix('elsewhere', 'FIX: login page forgets the email address');
		expect(repeatFixesOf(newFix, [open, elsewhere], now)).toEqual([]);
	});

	it('never names itself', () => {
		const itself = doneFix('new', newFix.title);
		expect(repeatFixesOf(newFix, [itself], now)).toEqual([]);
	});
});
