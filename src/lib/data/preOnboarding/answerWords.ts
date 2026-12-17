import { tapCards, typedBoxes } from './preOnboardingQuestions';
import type { PreOnboardingAnswers } from './validatePreOnboardingAnswers';

/** One answer as staff read it on the lead: the question and what was picked, ticked or typed. */
export type AnswerLine = { question: string; said: string };

export const notAnswered = 'Not answered';

function saidOf(answers: PreOnboardingAnswers, key: string): string {
	const given = answers[key];
	if (given === undefined) return notAnswered;
	return typeof given === 'string' ? given : given.join(', ');
}

/** Every card and typed box in order, with the lead's answer or that it was not answered. */
export function answerLinesOf(answers: PreOnboardingAnswers): AnswerLine[] {
	const cardLines = tapCards.map((card) => ({ question: card.question, said: saidOf(answers, card.key) }));
	const typedLines = typedBoxes.map((box) => ({ question: box.label, said: saidOf(answers, box.key) }));
	return [...cardLines, ...typedLines];
}
