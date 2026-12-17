import { tapCards, typedBoxes } from './preOnboardingQuestions';
import type { PreOnboardingAnswers } from './validatePreOnboardingAnswers';

function saidOf(answers: PreOnboardingAnswers, key: string): string[] {
	const given = answers[key];
	if (given === undefined) return [];
	return [typeof given === 'string' ? given : given.join(', ')];
}

/**
 * The answers a lead gave on its answers page, one line per tap card or typed box it answered, each in the card's own
 * words. A card left blank is left out, so nothing reads as said that was not.
 */
export function answersAsTold(answers: PreOnboardingAnswers): string[] {
	const cardLines = tapCards.flatMap((card) => saidOf(answers, card.key).map((said) => `${card.question} ${said}.`));
	const typedLines = typedBoxes.flatMap((box) => saidOf(answers, box.key).map((said) => `${box.label}: ${said}.`));
	return [...cardLines, ...typedLines];
}
