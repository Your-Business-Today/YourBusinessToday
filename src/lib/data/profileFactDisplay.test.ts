import { describe, expect, it } from 'vitest';
import { heldBetween, spokenProfileDate } from './profileFactDisplay';

describe('profile dates as a reader says them', () => {
	it('says a month and a year, or a year alone', () => {
		expect(spokenProfileDate('2015-03')).toBe('Mar 2015');
		expect(spokenProfileDate('2009')).toBe('2009');
	});

	it('says when a position was held, and nothing when the profile gives no dates', () => {
		expect(heldBetween({ startedOn: '2015-03', endedOn: null, isCurrent: true })).toBe('Mar 2015 – now');
		expect(heldBetween({ startedOn: '2009', endedOn: '2014', isCurrent: false })).toBe('2009 – 2014');
		expect(heldBetween({ startedOn: null, endedOn: '2014', isCurrent: false })).toBe('? – 2014');
		expect(heldBetween({ startedOn: null, endedOn: null, isCurrent: false })).toBe('');
	});
});
