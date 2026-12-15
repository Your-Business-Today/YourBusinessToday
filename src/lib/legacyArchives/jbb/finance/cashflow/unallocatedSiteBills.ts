import { numberOf } from '../../labour/labourFigures';
import type { KeptRow } from '../../financials/financialsExport';
import { outstandingGrossOf, outstandingNetOf, settledFractionOf } from './billPayments';
import { costSignOf } from './purchaseCostLines';
import { suggestedProjectOf } from './siteMatching';

/** An unpaid bill Xero tracked to the project's site that nobody allocated. */
export type UnallocatedSiteBill = {
	date: string;
	supplier: string;
	invoiceNumber: string;
	invoiceStatus: string;
	outstandingNet: number;
	outstandingGross: number;
};

const unallocated = '0';
const paidStatus = 'PAID';

/** The bills Xero holds for this site that no project counts, newest first. */
export function unallocatedSiteBillsOf(projectId: string, ledgerLines: KeptRow[], projects: KeptRow[]): UnallocatedSiteBill[] {
	const isThisSite = (line: KeptRow) => isTrackedTo(line, projectId, projects);
	return ledgerLines
		.filter((line) => isCandidate(line) && isThisSite(line))
		.map(billOf)
		.filter((bill) => bill.outstandingNet !== 0)
		.sort((first, second) => second.date.localeCompare(first.date));
}

function isTrackedTo(line: KeptRow, projectId: string, projects: KeptRow[]): boolean {
	const suggested = suggestedProjectOf(line.XeroSite ?? '', projects) ?? '';
	return suggested.toLowerCase() === projectId.toLowerCase();
}

function isCandidate(line: KeptRow): boolean {
	const isSiteTracked = (line.XeroSite ?? '') !== '';
	const isUnsettled = numberOf(line.AmountDue) !== 0 || (numberOf(line.InvoiceTotal) === 0 && line.InvoiceStatus !== paidStatus);
	return line.AllocationStatus === unallocated && isSiteTracked && isUnsettled;
}

function billOf(line: KeptRow): UnallocatedSiteBill {
	const sign = costSignOf(line);
	const net = sign * numberOf(line.Net);
	const tax = sign * numberOf(line.Tax);
	const invoiceStatus = line.InvoiceStatus ?? '';
	const fraction = settledFractionOf({ invoiceTotal: numberOf(line.InvoiceTotal), amountDue: numberOf(line.AmountDue), invoiceStatus });
	return {
		date: line.Date ?? '',
		supplier: line.ContactName ?? '',
		invoiceNumber: line.InvoiceNumber ?? '',
		invoiceStatus,
		outstandingNet: outstandingNetOf(net, fraction),
		outstandingGross: outstandingGrossOf(net, tax, fraction)
	};
}
