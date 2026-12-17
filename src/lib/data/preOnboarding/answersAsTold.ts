import { filledInBy, tapCards, type TapCard, type TypedBox } from './preOnboardingQuestions';
import type { PreOnboardingAnswers } from './validatePreOnboardingAnswers';

const choiceSeparator = ', ';
const partSeparator = '; ';

/**
 * The answers a lead gave on its answers page, one line per card it answered, each in the card's own words with what
 * it picked and any words it typed beside the card, then who filled them in. A card left blank is left out, so
 * nothing reads as said that was not.
 */
export function answersAsTold(answers: PreOnboardingAnswers): string[] {
	const cards = tapCards.flatMap((card) => cardAsTold(card, answers));
	const filler = typedAsTold(filledInBy, answers).map((typed) => `${typed}.`);
	return [...cards, ...filler];
}

function cardAsTold(card: TapCard, answers: PreOnboardingAnswers): string[] {
	const given = [...picksAsTold(card, answers), ...typedAsTold(card.typedBox, answers)];
	if (given.length === 0) return [];
	return [`${card.question} ${given.join(partSeparator)}.`];
}

function picksAsTold(card: TapCard, answers: PreOnboardingAnswers): string[] {
	const picked = [answers[card.key] ?? []].flat();
	if (picked.length === 0) return [];
	return [picked.join(choiceSeparator)];
}

function typedAsTold(box: TypedBox | null, answers: PreOnboardingAnswers): string[] {
	if (box === null) return [];
	const typed = answers[box.key];
	if (typed === undefined) return [];
	return [`${box.label}: ${typed}`];
}
