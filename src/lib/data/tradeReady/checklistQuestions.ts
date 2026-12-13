import { payBrackets, trades, workingArrangements, deductionAnswers, vatAnswers, type ChecklistAnswers } from './checklistAnswers';

export type ChecklistQuestionId = keyof ChecklistAnswers;

export type ChecklistQuestion = {
	id: ChecklistQuestionId;
	choices: string[];
};

export const checklistQuestions: ChecklistQuestion[] = [
	{ id: 'trade', choices: trades },
	{ id: 'workingArrangement', choices: Object.values(workingArrangements) },
	{ id: 'payBracket', choices: Object.values(payBrackets) },
	{ id: 'deduction', choices: Object.values(deductionAnswers) },
	{ id: 'vat', choices: Object.values(vatAnswers) }
];
