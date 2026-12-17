import type { SupabaseClient } from '@supabase/supabase-js';
import type { VatBalances, VatLiability, VatPayment } from '$lib/data/books/hmrc/vatBalance';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

type Money = number | string;
type LiabilityRow = { period_from: string; period_to: string; charge_type: string; original_amount: Money; outstanding_amount: Money | null; due_on: string | null };
type PaymentRow = { amount: Money; received_on: string | null };

const noBalances: VatBalances = { liabilities: [], payments: [] };

/** What HMRC last said the organisation owes and has paid, latest first; nothing before the tables' migration has run. */
export async function findVatBalances(supabase: SupabaseClient, organisationId: string): Promise<VatBalances> {
	const liabilities = await supabase
		.from('books_vat_liabilities')
		.select('period_from, period_to, charge_type, original_amount, outstanding_amount, due_on')
		.eq('organisation_id', organisationId)
		.order('period_from', { ascending: false });
	if (isSchemaNotYetMigrated(liabilities.error)) return noBalances;
	if (liabilities.error !== null) throw liabilities.error;
	const payments = await supabase
		.from('books_vat_payments')
		.select('amount, received_on')
		.eq('organisation_id', organisationId)
		.order('received_on', { ascending: false });
	if (payments.error !== null) throw payments.error;
	return { liabilities: (liabilities.data as LiabilityRow[]).map(fromLiabilityRow), payments: (payments.data as PaymentRow[]).map(fromPaymentRow) };
}

/** Replaces what was kept with HMRC's latest reading, all at once. */
export async function keepVatBalances(supabase: SupabaseClient, organisationId: string, balances: VatBalances): Promise<void> {
	const { liabilities, payments } = balances;
	const liabilityRows = liabilities.map(toLiabilityRow);
	const paymentRows = payments.map((payment) => ({ amount: payment.amount, received_on: payment.receivedOn }));
	const given = { target_organisation_id: organisationId, liabilities: liabilityRows, payments: paymentRows };
	const { error } = await supabase.rpc('keep_vat_balances', given);
	if (error !== null) throw error;
}

function fromLiabilityRow(row: LiabilityRow): VatLiability {
	const { period_from, period_to, charge_type, original_amount, outstanding_amount, due_on } = row;
	const outstandingAmount = outstanding_amount === null ? null : Number(outstanding_amount);
	return { periodFrom: period_from, periodTo: period_to, chargeType: charge_type, originalAmount: Number(original_amount), outstandingAmount, dueOn: due_on };
}

function fromPaymentRow(row: PaymentRow): VatPayment {
	return { amount: Number(row.amount), receivedOn: row.received_on };
}

function toLiabilityRow(liability: VatLiability): LiabilityRow {
	const { periodFrom, periodTo, chargeType, originalAmount, outstandingAmount, dueOn } = liability;
	return { period_from: periodFrom, period_to: periodTo, charge_type: chargeType, original_amount: originalAmount, outstanding_amount: outstandingAmount, due_on: dueOn };
}
