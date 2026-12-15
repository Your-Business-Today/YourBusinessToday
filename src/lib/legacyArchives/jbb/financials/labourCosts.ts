import { numberOf, roundedToPence } from '../labour/labourFigures';
import { CodeSums } from './codeSums';
import { KeptCodes, type FinancialsExport } from './financialsExport';

/** Approved labour on each centre, settlement variances alongside it: cost of sales that never came through Xero. */
export function labourByCode(kept: FinancialsExport): CodeSums {
	const labour = new CodeSums();
	const approved = kept.timesheets.filter((sheet) => sheet.Status === KeptCodes.approvedTimesheet);
	for (const sheet of approved) labour.add(sheet.CostCode, numberOf(sheet.CostAmount));
	for (const variance of kept.settlementVariances) labour.add(variance.CostCode, numberOf(variance.Amount));
	return labour;
}

/** Hours submitted but not yet approved on each centre, at each worker's rate: shown, never posted. */
export function pendingLabourByCode(kept: FinancialsExport): CodeSums {
	const rates = new Map(kept.workers.map((worker) => [worker.WorkerId, numberOf(worker.HourlyRate)]));
	const pending = new CodeSums();
	const isPending = (workerId: string, status: string) => status === KeptCodes.submittedTimesheet && rates.has(workerId);
	for (const sheet of kept.timesheets.filter((each) => isPending(each.WorkerId, each.Status))) {
		pending.add(sheet.CostCode, numberOf(sheet.Hours) * rates.get(sheet.WorkerId)!);
	}
	const rounded = new CodeSums();
	for (const code of pending.codes) rounded.add(code, roundedToPence(pending.amountOf(code)));
	return rounded;
}
