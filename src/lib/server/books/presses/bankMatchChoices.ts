import type { SupabaseClient } from '@supabase/supabase-js';
import { ukClockAt } from '$lib/data/ukClock';
import { unpaidInvoiceChoicesOf } from '$lib/data/books/presses/unpaidInvoiceChoices';
import type { BankMatchChoices } from '$lib/data/books/presses/moneyOutChoices';
import { readInvoicesPage } from '../invoicesPage';
import { readMoneyOutChoices } from './moneyOutChoices';

/**
 * What a statement line can be matched to on the Bank page: an issued invoice a payment in settles, or a cost a payment out
 * paid. The layout has let the person into the books, so the service client reads both.
 */
export async function readBankMatchChoices(service: SupabaseClient, organisationId: string): Promise<BankMatchChoices> {
	const today = ukClockAt(new Date()).date;
	const clients = { asPerson: service, afterAccessCheck: service };
	const [costChoices, invoicesPage] = await Promise.all([readMoneyOutChoices(service, organisationId, today), readInvoicesPage(clients, organisationId, today)]);
	return { ...costChoices, unpaidInvoices: unpaidInvoiceChoicesOf(invoicesPage.invoices) };
}
