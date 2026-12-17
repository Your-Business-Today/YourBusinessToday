import { describe, expect, it } from 'vitest';
import { answersAsTold } from './answersAsTold';

describe('the answers a lead gave, as told', () => {
	it('gives each answered card in its own words, ticks joined, and each typed box after the cards', () => {
		const told = answersAsTold({ reasonForContact: 'Chasing money', systems: ['Xero', 'Spreadsheets'], timeBackExample: 'Quotes go out late' });
		expect(told).toEqual([
			'What made you get in touch? Chasing money.',
			'Which systems do you use? Xero, Spreadsheets.',
			'One quick example, if you like: Quotes go out late.'
		]);
	});

	it('says nothing for a lead that answered nothing', () => {
		expect(answersAsTold({})).toEqual([]);
	});
});
