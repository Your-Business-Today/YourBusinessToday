export type Trade =
	| 'groundworker'
	| 'electrician'
	| 'plumber'
	| 'plasterer'
	| 'carpenter'
	| 'bricklayer'
	| 'decorator'
	| 'roofer'
	| 'other';

export type WorkingArrangement = 'soleTrader' | 'limitedCompany' | 'startingOut' | 'unsure';

export type PayBracket = 'under20' | 'from20To30' | 'from30To50' | 'over50';

export type DeductionAnswer = 'registered' | 'unregistered' | 'gross' | 'unsure';

export type VatAnswer = 'yes' | 'no' | 'unsure';

export type ChecklistAnswers = {
	trade?: Trade;
	workingArrangement?: WorkingArrangement;
	payBracket?: PayBracket;
	deduction?: DeductionAnswer;
	vat?: VatAnswer;
};

export const trades: Trade[] = ['groundworker', 'electrician', 'plumber', 'plasterer', 'carpenter', 'bricklayer', 'decorator', 'roofer', 'other'];

export const workingArrangements = {
	soleTrader: 'soleTrader',
	limitedCompany: 'limitedCompany',
	startingOut: 'startingOut',
	unsure: 'unsure'
} as const satisfies Record<WorkingArrangement, WorkingArrangement>;

export const payBrackets = {
	under20: 'under20',
	from20To30: 'from20To30',
	from30To50: 'from30To50',
	over50: 'over50'
} as const satisfies Record<PayBracket, PayBracket>;

export const deductionAnswers = {
	registered: 'registered',
	unregistered: 'unregistered',
	gross: 'gross',
	unsure: 'unsure'
} as const satisfies Record<DeductionAnswer, DeductionAnswer>;

export const vatAnswers = { yes: 'yes', no: 'no', unsure: 'unsure' } as const satisfies Record<VatAnswer, VatAnswer>;

export function isAnsweredInFull(answers: ChecklistAnswers): boolean {
	return answers.vat !== undefined;
}
