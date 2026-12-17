import { describe, expect, it } from 'vitest';
import { answersAsTold } from './answersAsTold';

describe('the answers a lead gave, as told', () => {
	it('gives each answered question in its own words with the boxes filled', () => {
		const told = answersAsTold({ officeCount: 4, quotingHours: 12, busiestRole: 'Office manager', fixFirst: 'Quotes go out late' });
		expect(told).toEqual([
			'How many people work in the business? In the office: 4.',
			'Roughly how many hours a week go on each of these? Quoting and estimating: 12.',
			'Which role does most of that, and what salary band is the role in? The role, such as office manager: Office manager.',
			'What went wrong most recently, and what would you fix first? In a sentence: Quotes go out late.'
		]);
	});

	it('says nothing for a lead that answered nothing', () => {
		expect(answersAsTold({})).toEqual([]);
	});
});
