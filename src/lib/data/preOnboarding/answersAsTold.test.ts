import { describe, expect, it } from 'vitest';
import { answersAsTold } from './answersAsTold';
import { tapCards } from './preOnboardingQuestions';

const tradeCard = tapCards.find((card) => card.key === 'trade');
const systemsCard = tapCards.find((card) => card.key === 'systems');

describe('the answers a lead gave, as told', () => {
	it('gives each answered card in its own words, with the ticks listed and the typed words beside them', () => {
		const trade = tradeCard?.choices[0] ?? '';
		const systems = systemsCard?.choices.slice(0, 2) ?? [];
		const told = answersAsTold({ trade, systems, systemsNamed: 'Xero for the books', filledInBy: 'Sam, director' });
		expect(told).toEqual([
			`What does your business do? ${trade}.`,
			`Which systems do you use? ${systems.join(', ')}; What's it called, and what does it do?: Xero for the books.`,
			'Your name and role: Sam, director'
		]);
	});

	it('says nothing for a lead that answered nothing', () => {
		expect(answersAsTold({})).toEqual([]);
	});
});
