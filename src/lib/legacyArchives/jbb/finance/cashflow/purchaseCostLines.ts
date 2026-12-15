import { numberOf } from '../../labour/labourFigures';
import { KeptCodes, type KeptRow } from '../../financials/financialsExport';
import { roundAwayFromZero } from './billPayments';

/** A purchase line as the project's cost of sales listed it: a whole line coded here, or this project's share of a split line. */
export type PurchaseCostLine = {
	lineId: string;
	date: string;
	supplier: string;
	invoiceNumber: string;
	centre: string;
	net: number;
	tax: number;
	isSplit: boolean;
	invoiceTotal: number;
	amountDue: number;
	invoiceStatus: string;
};

const creditSign = -1;
const debitSign = 1;

/** The sign a line's figures carry as cost: a supplier's credit note takes cost away. */
export function costSignOf(line: KeptRow): number {
	return line.Type === KeptCodes.supplierCredit ? creditSign : debitSign;
}

/** The project's allocated purchase lines, whole and split, newest first. */
export function purchaseCostLinesOf(projectId: string, ledgerLines: KeptRow[], costSplits: KeptRow[]): PurchaseCostLine[] {
	const isAllocated = (line: KeptRow) => line.AllocationStatus === KeptCodes.allocated;
	const whole = ledgerLines.filter((line) => isAllocated(line) && line.ProjectId === projectId && (line.CostCenterCode ?? '') !== '').map(wholeLineOf);
	const linesById = new Map(ledgerLines.filter(isAllocated).map((line) => [line.XeroLedgerLineId, line]));
	const shares = costSplits.filter((split) => split.ProjectId === projectId).flatMap((split) => shareOf(split, linesById.get(split.XeroLedgerLineId)));
	return [...whole, ...shares].sort((first, second) => second.date.localeCompare(first.date));
}

function wholeLineOf(line: KeptRow): PurchaseCostLine {
	const sign = costSignOf(line);
	return { ...billOf(line), centre: line.CostCenterCode ?? '', net: sign * numberOf(line.Net), tax: sign * numberOf(line.Tax), isSplit: false };
}

function shareOf(split: KeptRow, line: KeptRow | undefined): PurchaseCostLine[] {
	if (line === undefined) return [];
	const sign = costSignOf(line);
	const shareNet = numberOf(split.Net);
	const tax = taxShareOf(numberOf(line.Net), numberOf(line.Tax), shareNet);
	return [{ ...billOf(line), centre: split.CostCenterCode ?? '', net: sign * shareNet, tax: sign * tax, isSplit: true }];
}

/** A share's slice of its line's VAT, pro rata to its net. */
export function taxShareOf(lineNet: number, lineTax: number, shareNet: number): number {
	if (lineNet === 0) return 0;
	return roundAwayFromZero(lineTax * (shareNet / lineNet));
}

function billOf(line: KeptRow) {
	return {
		lineId: line.XeroLedgerLineId ?? '',
		date: line.Date ?? '',
		supplier: line.ContactName ?? '',
		invoiceNumber: line.InvoiceNumber ?? '',
		invoiceTotal: numberOf(line.InvoiceTotal),
		amountDue: numberOf(line.AmountDue),
		invoiceStatus: line.InvoiceStatus ?? ''
	};
}
