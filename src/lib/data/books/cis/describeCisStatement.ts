import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '$lib/data/books/money';
import type { CisPayment, CisStatement } from './cisStatement';
import { describeCisRegistration } from './describeCisRegistration';
import { describeTaxMonth } from './taxMonths';

function paymentLine(payment: CisPayment): string {
	const { paidOn, description, reference, gross, materials, labour, deduction, paidNet } = payment;
	const what = [description, reference === '' ? '' : `ref ${reference}`].filter((part) => part !== '').join(', ');
	const amounts = `gross ${formatPoundsAndPence(gross)}, materials ${formatPoundsAndPence(materials)}, labour ${formatPoundsAndPence(labour)}`;
	return `- Paid ${formatBritishDate(paidOn)} (${what}): ${amounts}, CIS deducted ${formatPoundsAndPence(deduction)}, paid ${formatPoundsAndPence(paidNet)}`;
}

/** A subcontractor's payment and deduction statement for a tax month, each payment on its own line, then the totals. */
export function describeCisStatement(statement: CisStatement): string {
	const { taxMonth, contractorName, subcontractorName, registration, payments, totals } = statement;
	const opening = `${contractorName}'s CIS payment and deduction statement for ${subcontractorName}, tax month ${describeTaxMonth(taxMonth)} (${describeCisRegistration(registration)}).`;
	if (payments.length === 0) return `${opening}\nNo payment was made to ${subcontractorName} in the tax month.`;
	const totalLine = `Totals: gross ${formatPoundsAndPence(totals.gross)}, materials ${formatPoundsAndPence(totals.materials)}, CIS deducted ${formatPoundsAndPence(totals.deduction)}, paid ${formatPoundsAndPence(totals.paidNet)}.`;
	return [opening, ...payments.map(paymentLine), totalLine].join('\n');
}
