import { describe, expect, it } from 'vitest';
import { howToldLength, validateLeadRefusal } from './leadNoRules';

const today = '2026-12-16';

describe('a No told to us', () => {
	it.each([
		['a real day and how they told us', { toldOn: '2026-12-15', howTold: 'Phoned Jeremy' }, null],
		['a day that is not a date', { toldOn: '15/12/2026', howTold: 'Phoned Jeremy' }, 'toldOn is a date written as 2026-11-30.'],
		['a day after today', { toldOn: '2026-12-17', howTold: 'Phoned Jeremy' }, 'toldOn is the day the lead told us, so it cannot be after today (2026-12-16).'],
		['no word on how', { toldOn: '2026-12-15', howTold: '' }, 'howTold says how the lead told us No, such as "phoned Jeremy".'],
		['too long a note', { toldOn: '2026-12-15', howTold: 'x'.repeat(howToldLength.maximum + 1) }, 'howTold is at most 500 characters; 501 were given.']
	])('with %s', (_, refusal, answer) => {
		expect(validateLeadRefusal(refusal, today)).toBe(answer);
	});
});
