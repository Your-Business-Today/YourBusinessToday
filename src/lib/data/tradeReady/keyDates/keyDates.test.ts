import { describe, expect, it } from 'vitest';
import { keyDatesAfter } from './keyDates';

const midDecember2026 = new Date(2026, 11, 13);

describe('the key dates ahead', () => {
	it('starts with paying through the tax code, 17 days away', () => {
		const [next] = keyDatesAfter(midDecember2026, true);
		expect(next).toMatchObject({
			kind: 'payThroughTaxCode',
			dueOn: '2026-12-30',
			taxYear: '2025/26',
			daysAway: 17
		});
	});

	it('runs in date order through the return, the quarterly update and the end of the tax year', () => {
		const kinds = keyDatesAfter(midDecember2026, true)
			.slice(0, 6)
			.map(({ kind, dueOn }) => `${kind} ${dueOn}`);
		expect(kinds).toEqual([
			'payThroughTaxCode 2026-12-30',
			'onlineReturn 2027-01-31',
			'quarterlyUpdate 2027-02-07',
			'taxYearEnds 2027-04-05',
			'taxYearStarts 2027-04-06',
			'quarterlyUpdate 2027-05-07'
		]);
	});

	it('leaves out quarterly updates for someone not in Making Tax Digital', () => {
		const kinds = keyDatesAfter(midDecember2026, false).map(({ kind }) => kind);
		expect(kinds).not.toContain('quarterlyUpdate');
		expect(kinds).toContain('secondPaymentOnAccount');
	});

	it('keeps a date that falls today', () => {
		const [next] = keyDatesAfter(new Date(2026, 11, 30, 15), false);
		expect(next).toMatchObject({ dueOn: '2026-12-30', daysAway: 0 });
	});

	it('gives the period a quarterly update covers', () => {
		const update = keyDatesAfter(midDecember2026, true).find(({ kind }) => kind === 'quarterlyUpdate');
		expect(update?.periodEndsOn).toBe('2027-01-05');
	});
});
