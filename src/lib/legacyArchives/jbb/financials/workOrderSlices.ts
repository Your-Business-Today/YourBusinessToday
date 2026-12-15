import { numberOf } from '../labour/labourFigures';
import type { FinancialsExport, KeptRow } from './financialsExport';
import { proportionalShares } from './shares';

/** A slice of a ledger line paid against a work order, on the centre the invoice was coded to. */
export interface WorkOrderSlice {
	workOrderId: string;
	amount: number;
	invoiceCode: string;
}

/** Every slice of spend linked to the project's work orders; a link on a split line is dealt across the line's shares. */
export function workOrderSlicesOf(kept: FinancialsExport): WorkOrderSlice[] {
	const linesById = new Map(kept.ledgerLines.map((line) => [line.XeroLedgerLineId, line]));
	const links = kept.workOrderLinks.filter((link) => link.ProjectId === kept.projectId && linesById.has(link.XeroLedgerLineId));
	return links.flatMap((link) => slicesOfLink(link, linesById.get(link.XeroLedgerLineId)!, kept.costSplits));
}

function slicesOfLink(link: KeptRow, line: KeptRow, costSplits: KeptRow[]): WorkOrderSlice[] {
	const code = codeOf(link.CostCenterCode) ?? codeOf(line.CostCenterCode);
	const amount = numberOf(link.Amount);
	if (code !== undefined) return [{ workOrderId: link.WorkOrderId, amount, invoiceCode: code }];
	const splits = costSplits.filter((split) => split.XeroLedgerLineId === line.XeroLedgerLineId);
	const weights = splits.map((split) => numberOf(split.Net));
	const hasNoShares = splits.length === 0 || numberOf(line.Net) === 0 || weights.every((weight) => weight === 0);
	if (hasNoShares) return [];
	const shares = proportionalShares(amount, weights);
	return splits.map((split, index) => ({ workOrderId: link.WorkOrderId, amount: shares[index], invoiceCode: split.CostCenterCode }));
}

function codeOf(kept: string | undefined): string | undefined {
	if (kept === undefined || kept === '') return undefined;
	return kept;
}
