import { keptAmountOf, totalOf } from './valuationFigures';
import { isKeptTrue } from '../labour/labourFigures';
import type { BadgeTone } from '$lib/components/site/badgeTones';

const statusNames: Record<string, string> = {
	'0': 'Draft',
	'1': 'Issued',
	'2': 'Paid',
	'3': 'Awaiting approval',
	'4': 'Approved',
	'5': 'Rejected',
	'6': 'Cancelled'
};
const statusTones: Record<string, BadgeTone> = { '1': 'progress', '2': 'positive', '3': 'warning', '4': 'positive', '5': 'negative' };
const InvoiceStatuses = { issued: '1', paid: '2', submitted: '3', approved: '4', rejected: '5', cancelled: '6' } as const;
const referenceWidth = 4;

/** A valuation invoice as the project's invoices section listed it. */
export type ArchivedValuationInvoice = {
	invoiceId: string;
	reference: string;
	periodMonth: string;
	amount: number;
	amountPaid: number;
	status: string;
	statusName: string;
	statusTone: BadgeTone;
	rejectionReason: string;
	isManual: boolean;
	isCancelled: boolean;
	isRejected: boolean;
	xeroNumber: string;
	xeroDate: string;
	claimId: string;
};

/** The invoice section's three totals; cancelled invoices are listed but never counted. */
export type InvoiceTotals = { awaitingApproval: number; paid: number; invoiced: number };

/** An invoice from its kept row, referenced as the portal referenced it: "VI-0007". */
export function archivedValuationInvoiceOf(fields: Record<string, string>): ArchivedValuationInvoice {
	const status = fields.Status ?? '0';
	return {
		invoiceId: fields.ValuationInvoiceId ?? '',
		reference: `VI-${String(keptAmountOf(fields, 'Number')).padStart(referenceWidth, '0')}`,
		periodMonth: fields.PeriodMonth ?? '',
		amount: keptAmountOf(fields, 'Amount'),
		amountPaid: keptAmountOf(fields, 'AmountPaid'),
		status,
		statusName: statusNames[status] ?? status,
		statusTone: statusTones[status] ?? 'neutral',
		rejectionReason: (fields.RejectionReason ?? '').trim(),
		isManual: isKeptTrue(fields.IsManual),
		isCancelled: status === InvoiceStatuses.cancelled,
		isRejected: status === InvoiceStatuses.rejected,
		xeroNumber: (fields.XeroInvoiceNumber ?? '').trim(),
		xeroDate: fields.XeroInvoiceDate ?? '',
		claimId: fields.ValuationClaimId ?? ''
	};
}

/** What is awaiting approval, what has been paid and what has been invoiced, as the section's header added them up. */
export function invoiceTotalsOf(invoices: ArchivedValuationInvoice[]): InvoiceTotals {
	const live = invoices.filter((invoice) => !invoice.isCancelled);
	const inStatus = (statuses: string[]) => live.filter((invoice) => statuses.includes(invoice.status));
	return {
		awaitingApproval: totalOf(inStatus([InvoiceStatuses.submitted, InvoiceStatuses.approved]), (invoice) => invoice.amount),
		paid: totalOf(live, (invoice) => invoice.amountPaid),
		invoiced: totalOf(inStatus([InvoiceStatuses.issued, InvoiceStatuses.paid]), (invoice) => invoice.amount)
	};
}

/** The invoices newest first, by their number. */
export function invoicesNewestFirst(invoices: ArchivedValuationInvoice[]): ArchivedValuationInvoice[] {
	return [...invoices].sort((first, second) => second.reference.localeCompare(first.reference));
}
