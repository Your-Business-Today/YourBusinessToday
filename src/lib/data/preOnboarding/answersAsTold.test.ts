import { describe, expect, it } from 'vitest';
import { answersAsTold } from './answersAsTold';

describe('the answers a lead gave, as told', () => {
	it.each([
		['a card picked once', { reasonForContact: 'Chasing money' }, ['What made you get in touch? Chasing money.']],
		['a card ticked several times', { systems: ['Xero', 'Spreadsheets'] }, ['Which systems do you use? Xero, Spreadsheets.']],
		[
			'a card with words typed beside it',
			{ trade: 'Other', tradeOther: 'Scaffolding' },
			['What does your business do? Other; What the business does: Scaffolding.']
		],
		['words typed beside a card left unpicked', { decisionDate: 'March' }, ['Is a date driving it? The date: March.']],
		['who filled the cards in', { filledInBy: 'Sam, office manager' }, ['Your name and role: Sam, office manager.']],
		['a card ticked with nothing', { systems: [] }, []],
		['nothing at all', {}, []]
	])('gives %s in the question’s own words, leaving out what was not said', (_, answers, told) => {
		expect(answersAsTold(answers)).toEqual(told);
	});

	it('keeps the order of the cards, not the order the answers were kept in', () => {
		expect(answersAsTold({ decidedBy: 'Me', reasonForContact: 'Chasing money' })).toEqual([
			'What made you get in touch? Chasing money.',
			'Who decides on going ahead? Me.'
		]);
	});
});
