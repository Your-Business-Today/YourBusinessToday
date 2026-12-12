import { payLimits } from '../pay/payRules';
import { totalOf, type PayFigures } from '../pay/payFigures';
import type { PayAccountName, PayAccounts } from './payAccounts';

/** What one filing posts to each account: positive is the account's own side, a debit for a cost and a credit for what is owed. */
export type PayPostingAmounts = Record<PayAccountName, number>;

/** A line of the pay journal, as the books take it. */
export type PayJournalLine = { accountId: string; costCentreId: null; debit: number; credit: number };

const pounds = (pence: number) => pence / payLimits.penceInAPound;
const inPence = (amount: number) => Math.round(amount * payLimits.penceInAPound);

function sumOf(lines: PayFigures[], ...names: (keyof PayFigures)[]): number {
	return pounds(names.reduce((total, name) => total + inPence(totalOf(lines, name)), 0));
}

/** What every person's figures in a filing come to, account by account. */
export function payPostingAmountsOf(lines: PayFigures[]): PayPostingAmounts {
	return {
		wages: sumOf(lines, 'gross'),
		employerNi: sumOf(lines, 'employerNi'),
		employerPension: sumOf(lines, 'employerPension'),
		netPay: sumOf(lines, 'net'),
		hmrc: sumOf(lines, 'paye', 'employeeNi', 'employerNi', 'studentLoan'),
		pensionOwed: sumOf(lines, 'employeePension', 'employerPension'),
		otherDeductions: sumOf(lines, 'otherDeductions')
	};
}

function lineOf(accountId: string, amount: number, isDebitSide: boolean): PayJournalLine {
	const isOnItsSide = amount >= 0;
	const size = Math.abs(amount);
	const isDebit = isOnItsSide === isDebitSide;
	return { accountId, costCentreId: null, debit: isDebit ? size : 0, credit: isDebit ? 0 : size };
}

/** The pay journal's lines: costs debited, what is owed credited, a negative sum on the other side, and nothing for a zero. */
export function payJournalLinesOf(amounts: PayPostingAmounts, accounts: PayAccounts, costNames: readonly PayAccountName[]): PayJournalLine[] {
	const names = Object.keys(amounts) as PayAccountName[];
	const posted = names.filter((name) => amounts[name] !== 0);
	return posted.map((name) => lineOf(accounts[name], amounts[name], costNames.includes(name)));
}

/** The lines that undo a journal: every debit made a credit and every credit a debit. */
export function reversedLinesOf(lines: PayJournalLine[]): PayJournalLine[] {
	return lines.map(({ accountId, debit, credit }) => ({ accountId, costCentreId: null, debit: credit, credit: debit }));
}
