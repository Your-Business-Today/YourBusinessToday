import type { SupabaseClient } from '@supabase/supabase-js';
import { cisTotalsOf, type CisStatement } from '$lib/data/books/cis/cisStatement';
import { taxMonthRefusal, type TaxMonth } from '$lib/data/books/cis/taxMonths';
import { findSupplier } from '$lib/server/books/suppliers/suppliers';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { findCisRegistrations } from './cisRegistrations';
import { findCisPaymentsInTaxMonth } from './cisPayments';

/** Whose statement is asked for: the contractor's books, the subcontractor and the tax month. */
export type CisStatementAsked = { organisationId: string; contractorName: string; supplierId: unknown; taxMonth: unknown };

/** A subcontractor's payment and deduction statement for a tax month: every payment made to it with CIS taken, and the totals. */
export async function readCisStatement(supabase: SupabaseClient, asked: CisStatementAsked): Promise<CisStatement> {
	const { organisationId, contractorName } = asked;
	refuseWhen(taxMonthRefusal('taxMonth', asked.taxMonth));
	const taxMonth = asked.taxMonth as TaxMonth;
	const supplier = await findSupplier(supabase, organisationId, asked.supplierId);
	const [registrations, payments] = await Promise.all([findCisRegistrations(supabase, organisationId), findCisPaymentsInTaxMonth(supabase, organisationId, taxMonth)]);
	const own = payments.filter((payment) => payment.supplierId === supplier.id);
	const registration = registrations.get(supplier.id) ?? null;
	return { taxMonth, contractorName, subcontractorName: supplier.name, registration, payments: own, totals: cisTotalsOf(own) };
}
