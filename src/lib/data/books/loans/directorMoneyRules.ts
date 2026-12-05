import { LedgerAccountTypes, type LedgerAccountType } from '../ledgerAccountTypes';
import { LoanRelationships, type LoanRelationship } from './loanAccountRules';

/** A director's or shareholder's loan account, as the rule reads it: whose it is and the chart's account it is kept on. */
export type OwnersLoan = { personName: string; relationship: LoanRelationship; accountCode: string; accountName: string };

/** The money in being matched: who the statement says it came from, and the kind of account it would be posted to. */
export type MoneyInPosting = { counterparty: string; accountType: LedgerAccountType; amountShown: string };

const ownersRelationships: readonly LoanRelationship[] = [LoanRelationships.director, LoanRelationships.shareholder];
const wordPattern = /[A-Z]+/g;

/**
 * Why money a director or shareholder paid in cannot be posted as income, naming the loan account it goes to, or null when
 * it is not income or no director's surname is in the counterparty. Money an owner puts in is owed back to them, never earned.
 */
export function directorMoneyAsIncomeRefusal(posting: MoneyInPosting, loans: OwnersLoan[]): string | null {
	if (posting.accountType !== LedgerAccountTypes.income) return null;
	const owner = loans.find((loan) => isOwnersLoan(loan) && isNamedIn(posting.counterparty, loan.personName));
	if (owner === undefined) return null;
	return (
		`${posting.amountShown} from ${posting.counterparty} came from ${owner.personName}, a ${owner.relationship}, so it is never income: ` +
		`match it to their loan account, ${owner.accountCode} ${owner.accountName}, with account.`
	);
}

function isOwnersLoan(loan: OwnersLoan): boolean {
	return ownersRelationships.includes(loan.relationship);
}

/** Whether the person's surname stands as a whole word in the counterparty, as banks print it: BEADLE EM & GJ names James Beadle. */
export function isNamedIn(counterparty: string, personName: string): boolean {
	const personWords = wordsOf(personName);
	const surname = personWords.at(-1);
	if (surname === undefined) return false;
	return wordsOf(counterparty).includes(surname);
}

function wordsOf(text: string): string[] {
	return text.toUpperCase().match(wordPattern) ?? [];
}
