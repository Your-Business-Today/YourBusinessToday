import { describe, expect, it } from 'vitest';
import { sendingsLeftAt, shareForThisSending } from './sendingHours';

const friday = '2026-12-04';
const saturday = '2026-12-05';

describe('the hours approach emails go in', () => {
	it('counts the sendings left in a working day, this one included', () => {
		expect(sendingsLeftAt({ date: friday, time: '09:01' })).toBe(9);
		expect(sendingsLeftAt({ date: friday, time: '13:30' })).toBe(5);
		expect(sendingsLeftAt({ date: friday, time: '17:59' })).toBe(1);
	});

	it('sends nothing before nine, after five or at the weekend', () => {
		expect(sendingsLeftAt({ date: friday, time: '08:59' })).toBe(0);
		expect(sendingsLeftAt({ date: friday, time: '18:00' })).toBe(0);
		expect(sendingsLeftAt({ date: saturday, time: '10:00' })).toBe(0);
	});

	it('spreads what is due over the sendings left, within today’s room', () => {
		expect(shareForThisSending(25, 25, 9)).toBe(3);
		expect(shareForThisSending(40, 10, 5)).toBe(2);
		expect(shareForThisSending(2, 25, 9)).toBe(1);
		expect(shareForThisSending(7, 25, 1)).toBe(7);
		expect(shareForThisSending(0, 25, 9)).toBe(0);
		expect(shareForThisSending(5, 0, 9)).toBe(0);
	});
});
