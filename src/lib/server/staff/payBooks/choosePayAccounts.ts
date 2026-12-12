import type { SupabaseClient } from '@supabase/supabase-js';
import { isUuid } from '$lib/data/isUuid';
import { LedgerAccountTypes } from '$lib/data/books/ledgerAccountTypes';
import {
	costAccountNames,
	payAccountColumns,
	payAccountInput,
	payAccountNames,
	type PayAccountName,
	type PayAccounts
} from '$lib/data/staff/payBooks/payAccounts';
import { payBooksRefusals as refusals } from '$lib/data/staff/payBooks/payBooksRefusals';
import { findChartOfAccounts, type LedgerAccount } from '$lib/server/books/chartOfAccounts';
import { keptLeave, refusedLeave, type LeaveKeeping } from '../leave/leaveKeeping';
import { openPayRegister } from '../pay/payReach';
import type { StaffKeeper } from '../staffRegisterView';
import { payBooksTables } from './payBooksStorage';

function accountRefusal(name: PayAccountName, given: unknown, chart: LedgerAccount[]): string | null {
	const isId = typeof given === 'string' && isUuid(given);
	if (!isId) return refusals.accountId(name);
	const account = chart.find((candidate) => candidate.id === given && !candidate.isArchived);
	if (account === undefined) return refusals.notInChart(name);
	const expectedType = costAccountNames.includes(name) ? LedgerAccountTypes.expense : LedgerAccountTypes.liability;
	return account.accountType === expectedType ? null : refusals.wrongType(name, expectedType);
}

function accountsGiven(input: Record<string, unknown>, chart: LedgerAccount[]): PayAccounts | string {
	for (const name of payAccountNames) {
		const refusal = accountRefusal(name, input[payAccountInput(name)], chart);
		if (refusal !== null) return refusal;
	}
	return Object.fromEntries(payAccountNames.map((name) => [name, String(input[payAccountInput(name)])])) as PayAccounts;
}

/** A director chooses the ledger accounts staff pay posts to: three expense accounts for the costs, four liabilities for what is owed. */
export async function choosePayAccounts(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<LeaveKeeping> {
	const view = await openPayRegister(supabase, keeper);
	if (view === null) return refusedLeave(refusals.notADirector);
	const chart = await findChartOfAccounts(supabase, keeper.organisationId);
	const accounts = accountsGiven(input, chart.accounts);
	if (typeof accounts === 'string') return refusedLeave(accounts);
	const columns = Object.fromEntries(payAccountNames.map((name) => [payAccountColumns[name], accounts[name]]));
	const row = { organisation_id: keeper.organisationId, chosen_by: keeper.accountId, ...columns };
	const { error } = await supabase.from(payBooksTables.accounts).insert(row);
	if (error) throw error;
	return keptLeave('Staff pay now posts to the accounts chosen. Pay already posted stays where it was posted.');
}
