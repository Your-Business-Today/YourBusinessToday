import { InvoiceStatuses, type InvoiceStatus } from '../invoiceStatuses';

/** Which presses an invoice offers, as the connector's own rules allow them for where it stands. */
export type InvoicePresses = { canIssue: boolean; canSend: boolean; canRecordPayment: boolean; canVoid: boolean };

const nothingPaid = 0;

/**
 * A draft is issued; an issued invoice is sent and paid against; a paid one may be sent again; one with nothing paid
 * against it and not yet void may be voided. A void invoice offers nothing.
 */
export function invoicePressesOf(status: InvoiceStatus, amountPaid: number): InvoicePresses {
	const isDraft = status === InvoiceStatuses.draft;
	const isIssued = status === InvoiceStatuses.issued;
	const isPaid = status === InvoiceStatuses.paid;
	const isUnpaidSoFar = amountPaid === nothingPaid;
	return {
		canIssue: isDraft,
		canSend: isIssued || isPaid,
		canRecordPayment: isIssued,
		canVoid: (isDraft || isIssued) && isUnpaidSoFar
	};
}

/** Whether the invoice offers any press at all, so a void one shows no panel of them. */
export function hasAnyPress(presses: InvoicePresses): boolean {
	return Object.values(presses).some((isOffered) => isOffered);
}
