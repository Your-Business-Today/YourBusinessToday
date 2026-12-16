import { describe, expect, it } from 'vitest';
import { describeSendsLeft } from './describeDailyLimit';

describe('sends left today, for planning a batch before sending', () => {
	it('says how many more can go today against the limit', () => {
		expect(describeSendsLeft({ limit: 15, warmUpWeek: 2, sentToday: 5 })).toMatch(/^Sends left today: 10 of 15\./);
	});

	it('says none are left once the limit is reached, never a negative figure', () => {
		expect(describeSendsLeft({ limit: 15, warmUpWeek: 2, sentToday: 17 })).toMatch(/^Sends left today: 0 of 15\./);
	});
});
