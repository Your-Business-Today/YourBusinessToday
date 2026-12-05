import { describe, expect, it } from 'vitest';
import { describeNextSending } from './nextSending';

const thursday = '2026-12-03';
const friday = '2026-12-04';
const saturday = '2026-12-05';
const sunday = '2026-12-06';

describe('when the next hourly sending is', () => {
	it('is the next knock today while the working day has one left', () => {
		expect(describeNextSending({ date: friday, time: '07:10' })).toBe('today at about 9:25am');
		expect(describeNextSending({ date: friday, time: '09:24' })).toBe('today at about 9:25am');
		expect(describeNextSending({ date: friday, time: '11:40' })).toBe('today at about 12:25pm');
		expect(describeNextSending({ date: friday, time: '17:00' })).toBe('today at about 5:25pm');
	});

	it('is the first knock of the next working day once today has none left', () => {
		expect(describeNextSending({ date: thursday, time: '17:25' })).toBe('tomorrow at about 9:25am');
		expect(describeNextSending({ date: friday, time: '18:00' })).toBe('on Monday at about 9:25am');
		expect(describeNextSending({ date: saturday, time: '14:30' })).toBe('on Monday at about 9:25am');
		expect(describeNextSending({ date: sunday, time: '10:00' })).toBe('tomorrow at about 9:25am');
	});
});
