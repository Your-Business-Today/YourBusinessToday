import { preOnboardingQuestions, type AnswerField, type PreOnboardingQuestion } from './preOnboardingQuestions';
import type { PreOnboardingAnswers } from './validatePreOnboardingAnswers';

/**
 * The answers a lead gave on its answers page, one line per question it answered, each in the question's own words
 * with the label of every box it filled. A question left blank is left out, so nothing reads as said that was not.
 */
export function answersAsTold(answers: PreOnboardingAnswers): string[] {
	return preOnboardingQuestions.flatMap((question) => questionAsTold(question, answers));
}

function questionAsTold(question: PreOnboardingQuestion, answers: PreOnboardingAnswers): string[] {
	const given = question.fields.flatMap((field) => fieldAsTold(field, answers));
	if (given.length === 0) return [];
	return [`${question.question} ${given.join('; ')}.`];
}

function fieldAsTold(field: AnswerField, answers: PreOnboardingAnswers): string[] {
	const answer = answers[field.key];
	if (answer === undefined) return [];
	return [`${field.label}: ${answer}`];
}
