import type { SupabaseClient } from '@supabase/supabase-js';
import { findChartOfAccounts } from '$lib/server/books/chartOfAccounts';
import { LedgerAccountTypes } from '$lib/data/books/ledgerAccountTypes';
import { findPayAccounts } from './findPayAccounts';
import type { PayAccounts } from '$lib/data/staff/payBooks/payAccounts';

/** An account staff pay may post to: an expense account for a cost, a liability for what is owed. */
export type PayAccountChoice = { id: string; code: string; name: string; isCost: boolean };

/** The accounts staff pay posts to now, and every open expense and liability account it may post to instead. */
export type PayAccountChoices = { chosen: PayAccounts | null; choices: PayAccountChoice[] };

const choosableTypes: string[] = [LedgerAccountTypes.expense, LedgerAccountTypes.liability];

export async function readPayAccountChoices(supabase: SupabaseClient, organisationId: string): Promise<PayAccountChoices> {
	const [chosen, chart] = await Promise.all([findPayAccounts(supabase, organisationId), findChartOfAccounts(supabase, organisationId)]);
	const open = chart.accounts.filter((account) => !account.isArchived && choosableTypes.includes(account.accountType));
	const choices = open.map(({ id, code, name, accountType }) => ({ id, code, name, isCost: accountType === LedgerAccountTypes.expense }));
	return { chosen, choices };
}
