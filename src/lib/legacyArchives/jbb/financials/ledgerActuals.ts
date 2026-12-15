import { numberOf } from '../labour/labourFigures';
import { CodeSums } from './codeSums';
import { KeptCodes, type FinancialsExport, type KeptRow } from './financialsExport';

/** A ledger line's net as cost: a supplier's credit note takes cost away. */
export function signedNetOf(line: KeptRow, net: number): number {
	return line.Type === KeptCodes.supplierCredit ? -net : net;
}

/** The ledger lines allocated in the portal that were not settlement of approved labour, by id. */
export function costLinesById(kept: FinancialsExport): Map<string, KeptRow> {
	const covered = new Set(kept.timesheetCovers.map((cover) => cover.XeroLedgerLineId));
	const isCost = (line: KeptRow) => line.AllocationStatus === KeptCodes.allocated && !covered.has(line.XeroLedgerLineId);
	return new Map(kept.ledgerLines.filter(isCost).map((line) => [line.XeroLedgerLineId, line]));
}

/** The spend on each centre: whole lines coded to the project, and the project's shares of split lines. */
export function actualByCode(kept: FinancialsExport): CodeSums {
	const actual = new CodeSums();
	const costLines = costLinesById(kept);
	for (const line of costLines.values()) {
		const code = line.CostCenterCode ?? '';
		const isCodedHere = line.ProjectId === kept.projectId && code !== '';
		if (!isCodedHere) continue;
		actual.add(code, signedNetOf(line, numberOf(line.Net)));
	}
	for (const split of kept.costSplits.filter((each) => each.ProjectId === kept.projectId)) {
		const line = costLines.get(split.XeroLedgerLineId);
		if (line === undefined) continue;
		actual.add(split.CostCenterCode, signedNetOf(line, numberOf(split.Net)));
	}
	return actual;
}
