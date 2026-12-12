import type { BillingChoice } from '../organisationBilling';

/** What the journal and month-end forms offer: every account in use, the expense accounts among them, and the cost centres. */
export type JournalChoices = { accounts: BillingChoice[]; expenseAccounts: BillingChoice[]; costCentres: BillingChoice[] };

/** One line of a journal as its form holds it while a person types: every figure as it was typed. */
export type JournalLineDraft = { accountId: string; costCentreId: string; debit: string; credit: string; description: string };

const leftEmpty = '';

/** A new line, on no account yet. */
export function blankJournalLine(): JournalLineDraft {
	return { accountId: leftEmpty, costCentreId: leftEmpty, debit: leftEmpty, credit: leftEmpty, description: leftEmpty };
}

/** The line as post_journal takes it: each box left empty left out, so a debit line sends no credit and the action checks what was typed. */
export function fieldsOfJournalLine(line: JournalLineDraft): Record<string, string> {
	return Object.fromEntries(Object.entries(line).filter(([, value]) => value !== leftEmpty));
}
