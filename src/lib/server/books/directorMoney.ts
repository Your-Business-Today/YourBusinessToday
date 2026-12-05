import type { SupabaseClient } from '@supabase/supabase-js';
import { directorMoneyAsIncomeRefusal } from '$lib/data/books/loans/directorMoneyRules';
import type { LedgerAccountType } from '$lib/data/books/ledgerAccountTypes';
import { formatPoundsAndPence } from '$lib/data/books/money';
import { refuseWhen } from './booksRefusal';
import type { HeldBankLine } from './heldBankLine';
import { findLoanAccounts } from './loanAccounts';

const nothing = 0;

/** Refuses money in from a director or shareholder being posted as income, by hand or by a bank rule, naming their loan account. */
export async function refuseDirectorMoneyAsIncome(
	supabase: SupabaseClient,
	organisationId: string,
	line: HeldBankLine,
	accountType: LedgerAccountType
): Promise<void> {
	const isMoneyIn = line.amount > nothing;
	if (!isMoneyIn) return;
	const loans = await findLoanAccounts(supabase, organisationId);
	const posting = { counterparty: line.counterparty, accountType, amountShown: formatPoundsAndPence(line.amount) };
	refuseWhen(directorMoneyAsIncomeRefusal(posting, loans));
}
