import { deductionAnswers, payBrackets, vatAnswers, workingArrangements, type ChecklistAnswers } from './checklistAnswers';

export function isSelfEmployed(answers: ChecklistAnswers): boolean {
	return answers.workingArrangement !== workingArrangements.limitedCompany;
}

export function hasLimitedCompany(answers: ChecklistAnswers): boolean {
	return answers.workingArrangement === workingArrangements.limitedCompany;
}

export function isPaidOver30Thousand(answers: ChecklistAnswers): boolean {
	return answers.payBracket === payBrackets.from30To50 || answers.payBracket === payBrackets.over50;
}

export function isPaidOver50Thousand(answers: ChecklistAnswers): boolean {
	return answers.payBracket === payBrackets.over50;
}

export function isPaidUnder20Thousand(answers: ChecklistAnswers): boolean {
	return answers.payBracket === payBrackets.under20;
}

export function isPaidGross(answers: ChecklistAnswers): boolean {
	return answers.deduction === deductionAnswers.gross;
}

export function isRegisteredForCis(answers: ChecklistAnswers): boolean {
	return answers.deduction === deductionAnswers.registered;
}

export function isVatRegistered(answers: ChecklistAnswers): boolean {
	return answers.vat === vatAnswers.yes;
}

export function isInMakingTaxDigital(answers: ChecklistAnswers): boolean {
	return isSelfEmployed(answers) && !isPaidUnder20Thousand(answers);
}

export function owesTaxBeyondDeductions(answers: ChecklistAnswers): boolean {
	return isSelfEmployed(answers) && (isPaidGross(answers) || isPaidOver30Thousand(answers));
}
