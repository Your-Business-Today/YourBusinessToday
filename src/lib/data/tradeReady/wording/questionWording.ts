import type { ChecklistQuestionId } from '../checklistQuestions';
import type { QuestionsWording } from './checklistWordingType';
import type { Choice } from './refundWordingType';

export type OneQuestionWording = { question: string; hint: string; choices: Record<string, Choice> };

export function questionWordingFor(questions: QuestionsWording, id: ChecklistQuestionId): OneQuestionWording {
	const wording: { question: string; hint?: string; choices: Record<string, Choice> } = questions[id];
	return { question: wording.question, hint: wording.hint ?? '', choices: wording.choices };
}
