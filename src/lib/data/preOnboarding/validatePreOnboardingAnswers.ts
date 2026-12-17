import { notSure } from './tapCardChoices';
import { tapCards, typedBoxes, type TapCard, type TypedBox } from './preOnboardingQuestions';

/** What the answers page keeps: a card's pick, or its ticks, and each typed box, by key; a skipped one is left out. */
export type PreOnboardingAnswers = Record<string, string | string[]>;

/** Every value the form sent under each name, as a form sends a ticked card's boxes under one name. */
export type GivenAnswers = Record<string, string[]>;

type Reading = { value: string | string[] | null } | { refusal: string };

const noAnswer = '';

function isOffered(card: TapCard, picked: string): boolean {
	return picked === notSure || card.choices.includes(picked);
}

function readCard(card: TapCard, given: string[]): Reading {
	const picked = given.filter((value) => value !== noAnswer);
	if (picked.length === 0) return { value: null };
	const isEveryPickOffered = picked.every((value) => isOffered(card, value));
	if (!isEveryPickOffered) return { refusal: `${card.question} Choose from the answers listed.` };
	if (card.isMultiple) return { value: picked };
	if (picked.length > 1) return { refusal: `${card.question} Choose one answer.` };
	return { value: picked[0] };
}

function readTypedBox(box: TypedBox, given: string[]): Reading {
	const words = (given[0] ?? noAnswer).trim();
	if (words === noAnswer) return { value: null };
	if (words.length > box.longest) return { refusal: `${box.label}: at most ${box.longest} characters.` };
	return { value: words };
}

function keepReading(answers: PreOnboardingAnswers, key: string, reading: Reading): string | null {
	if ('refusal' in reading) return reading.refusal;
	if (reading.value !== null) answers[key] = reading.value;
	return null;
}

/** Checks every card against its choices and every typed box against its limit; refuses, never repairs. */
export function validatePreOnboardingAnswers(given: GivenAnswers): PreOnboardingAnswers | string {
	const answers: PreOnboardingAnswers = {};
	for (const card of tapCards) {
		const refusal = keepReading(answers, card.key, readCard(card, given[card.key] ?? []));
		if (refusal !== null) return refusal;
	}
	for (const box of typedBoxes) {
		const refusal = keepReading(answers, box.key, readTypedBox(box, given[box.key] ?? []));
		if (refusal !== null) return refusal;
	}
	return answers;
}
