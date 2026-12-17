import { filledInBy, tapCards, type TapCard, type TypedBox } from './preOnboardingQuestions';
import type { PreOnboardingAnswers } from './validatePreOnboardingAnswers';

const listSeparator = ', ';

/**
 * The answers a lead gave on its answers page, one line per card it answered, each in the card's own words with
 * the words it typed beside it. A card left blank is left out, so nothing reads as said that was not.
 */
export function answersAsTold(answers: PreOnboardingAnswers): string[] {
	const cardsTold = tapCards.flatMap((card) => cardAsTold(card, answers));
	return [...cardsTold, ...typedBoxAsTold(filledInBy, answers)];
}

function answerOf(key: string, answers: PreOnboardingAnswers): string | null {
	const answer = answers[key];
	if (answer === undefined) return null;
	if (Array.isArray(answer)) return answer.join(listSeparator);
	return answer;
}

function cardAsTold(card: TapCard, answers: PreOnboardingAnswers): string[] {
	const picked = answerOf(card.key, answers);
	const typed = typedBoxAsTold(card.typedBox, answers);
	const given = [...(picked === null ? [] : [picked]), ...typed];
	if (given.length === 0) return [];
	return [`${card.question} ${given.join('; ')}.`];
}

function typedBoxAsTold(box: TypedBox | null, answers: PreOnboardingAnswers): string[] {
	if (box === null) return [];
	const typed = answerOf(box.key, answers);
	if (typed === null) return [];
	return [`${box.label}: ${typed}`];
}
