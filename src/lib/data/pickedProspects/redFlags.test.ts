import { describe, expect, it } from 'vitest';
import { filingKinds } from '$lib/data/filingKinds';
import { redFlagSkipNote, redFlagsOf } from './redFlags';

const now = Date.parse('2026-12-07T12:00:00Z');
const accounts = (filedOn: string) => ({ kind: filingKinds.accounts, filedOn });
const directorGone = (filedOn: string) => ({ kind: filingKinds.officerResigned, filedOn });

describe('red flags on a picked firm', () => {
	it('finds none on a firm that files once a year and keeps its directors', () => {
		expect(redFlagsOf([accounts('2026-10-01'), accounts('2025-10-01'), directorGone('2025-02-01')], now)).toEqual([]);
	});

	it('flags years of accounts caught up in one day, as KGA Enterprises filed them', () => {
		const filings = ['2026-10-01', '2026-10-01', '2026-10-01', '2026-10-01', '2026-10-01'].map(accounts);
		expect(redFlagsOf(filings, now)).toEqual(['5 sets of accounts filed on 2026-10-01']);
	});

	it('flags a strike-off notice and directors coming and going, as FRS Car Parts showed', () => {
		const filings = [{ kind: filingKinds.gazetteNotice, filedOn: '2024-03-12' }, directorGone('2025-05-01'), directorGone('2026-02-01')];
		expect(redFlagsOf(filings, now)).toEqual(['a gazette notice of strike-off on 2024-03-12', '2 directors gone since 2023-12-08']);
	});

	it('leaves out what happened more than three years ago', () => {
		expect(redFlagsOf([{ kind: filingKinds.gazetteNotice, filedOn: '2020-01-01' }, accounts('2019-05-05'), accounts('2019-05-05')], now)).toEqual([]);
	});

	it('says why in the note kept on the firm', () => {
		expect(redFlagSkipNote(['a', 'b'])).toBe('Skipped by itself for red flags on Companies House: a; b.');
	});
});
