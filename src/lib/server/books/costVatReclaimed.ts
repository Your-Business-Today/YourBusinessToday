import type { SupabaseClient } from '@supabase/supabase-js';
import type { CostVat } from '$lib/data/books/costVat/costVat';
import { costVatOf, validateCostVatRequest } from '$lib/data/books/costVat/costVatRules';
import type { VatReclaimed } from '$lib/data/books/expensePostings';
import { SystemAccounts } from '$lib/data/books/systemAccounts';
import { isReverseCharge } from '$lib/data/vat/lineVatRates';
import { findVatSetup } from '$lib/server/organisations/findVatSetup';
import { BooksRefusal } from './booksRefusal';
import { findOrOpenSystemAccount } from './systemAccounts';

/** The VAT a cost carries, and where its recording reclaims it, or null when it carries none to reclaim. */
export type CostVatPosting = { vat: CostVat; reclaimed: VatReclaimed | null };

const nothing = 0;

/** The VAT on the cost as the person gave it, checked against the organisation's VAT setup, and the account it is reclaimed on. */
export async function readCostVatPosting(
	supabase: SupabaseClient,
	organisationId: string,
	fields: Record<string, unknown>,
	amount: number
): Promise<CostVatPosting> {
	const request = keptOrRefused(validateCostVatRequest(fields));
	const setup = await findVatSetup(supabase, organisationId);
	const vat = keptOrRefused(costVatOf(request, amount, setup));
	if (vat.vatAmount === nothing) return { vat, reclaimed: null };
	const accountId = await findOrOpenSystemAccount(supabase, organisationId, SystemAccounts.vatReclaimable);
	const owedOnAccountId = await reverseChargeOwedAccountId(supabase, organisationId, vat);
	return { vat, reclaimed: { accountId, amount: vat.vatAmount, owedOnAccountId } };
}

async function reverseChargeOwedAccountId(supabase: SupabaseClient, organisationId: string, vat: CostVat): Promise<string | null> {
	if (!isReverseCharge(vat.vatRate)) return null;
	return findOrOpenSystemAccount(supabase, organisationId, SystemAccounts.vatOwed);
}

function keptOrRefused<Kept>(checked: Kept | string): Kept {
	if (typeof checked === 'string') throw new BooksRefusal(checked);
	return checked;
}

/** What 0440's recording step keeps of the cost's VAT, beside the journal that reclaims it. */
export function costVatArgument({ vat, reclaimed }: CostVatPosting) {
	return {
		vat_rate: vat.vatRate,
		vat_percent: vat.vatPercent,
		vat_amount: vat.vatAmount,
		reclaimed_on_account_id: reclaimed?.accountId ?? null,
		owed_on_account_id: reclaimed?.owedOnAccountId ?? null
	};
}
