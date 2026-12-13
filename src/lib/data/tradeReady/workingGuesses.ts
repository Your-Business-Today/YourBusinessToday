import type { PayBracket } from './checklistAnswers';

/** Not GOV.UK figures: the guesses the money at stake rests on until the person types their own, and labelled so on screen. */
export const workingGuesses = {
	workCostsShareOfPay: 0.1,
	payBeforeAnyAnswer: 30000,
	middleOfPayBracket: {
		under20: 15000,
		from20To30: 25000,
		from30To50: 40000,
		over50: 60000
	} satisfies Record<PayBracket, number>
};
