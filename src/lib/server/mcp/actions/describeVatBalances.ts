import type { VatBalances, VatLiability, VatPayment } from '$lib/data/books/hmrc/vatBalance';

/** What HMRC says is owed and paid, in words, as HMRC last gave it to the books. */
export function describeVatBalances(organisationName: string, balances: VatBalances): string {
	const { liabilities, payments } = balances;
	const owed = liabilities.length === 0 ? 'No VAT charges.' : `VAT charges:\n${liabilities.map(describeLiability).join('\n')}`;
	const paid = payments.length === 0 ? 'No VAT payments.' : `VAT payments:\n${payments.map(describePayment).join('\n')}`;
	return `${organisationName}'s VAT with HMRC over the last year, as HMRC last gave it:\n${owed}\n${paid}`;
}

function describeLiability(liability: VatLiability): string {
	const { periodFrom, periodTo, chargeType, originalAmount, outstandingAmount, dueOn } = liability;
	const outstanding = outstandingAmount === null ? 'nothing outstanding' : `£${outstandingAmount.toFixed(2)} outstanding`;
	const due = dueOn === null ? '' : `, due ${dueOn}`;
	return `- ${periodFrom} to ${periodTo}, ${chargeType}: £${originalAmount.toFixed(2)}, ${outstanding}${due}`;
}

function describePayment(payment: VatPayment): string {
	const received = payment.receivedOn === null ? 'not yet received' : `received ${payment.receivedOn}`;
	return `- £${payment.amount.toFixed(2)}, ${received}`;
}
