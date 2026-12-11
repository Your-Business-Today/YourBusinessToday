import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '../money';
import type { MarginLine, MarginReport } from './margins';

/** A margin in words: earned, costs, gross profit and the margin, or that nothing was earned. */
export function marginWords(line: MarginLine): string {
	const margin = line.marginPercent === null ? 'no margin, as nothing was earned' : `${line.marginPercent}% margin`;
	return `earned ${formatPoundsAndPence(line.revenue)}, costs ${formatPoundsAndPence(line.costs)}, gross profit ${formatPoundsAndPence(line.grossProfit)}, ${margin}`;
}

/** The period's margins, as the connector answers them: the whole period, then by customer, cost centre and invoice, least profitable first. */
export function describeMargins(organisationName: string, report: MarginReport): string {
	const heading = `${organisationName}'s margins on invoices issued ${formatBritishDate(report.start)} to ${formatBritishDate(report.end)}: ${marginWords(report.total)}. Costs are those mapped to each invoice; a cost not mapped counts nowhere.`;
	const customers = report.customers.map((customer) => `- ${customer.customerName} (${customer.invoiceCount} invoices): ${marginWords(customer)}`);
	const centres = report.costCentres.map((centre) => `- ${centre.costCentreName}: ${marginWords(centre)}`);
	const invoices = report.invoices.map((invoice) => `- ${invoice.printedNumber}, ${invoice.customerName}, ${formatBritishDate(invoice.issueDate)}: ${marginWords(invoice)} (invoice ${invoice.invoiceId})`);
	return [heading, 'By customer:', ...customers, 'By cost centre:', ...centres, 'By invoice:', ...invoices].join('\n');
}
