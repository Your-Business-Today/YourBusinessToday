import { formatBritishDate, formatUkDateTime } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '$lib/data/books/money';
import type { PayRun, PayRunInFull, PayRunLine } from './payRun';
import type { PayeeDue, PayRunDraft, RunningTotals } from './payRunDraft';
import { payRunStatusLabels } from './payRunRules';

const payeeLine = (due: PayeeDue) => `- ${due.payee}: ${formatPoundsAndPence(due.total)} over ${due.billCount} bill(s)`;

/** Every payee a run on the day could pay, as the connector answers it. */
export function describePayRunDraft(organisationName: string, draft: PayRunDraft): string {
	const { payOn, payees } = draft;
	const day = formatBritishDate(payOn);
	if (payees.length === 0) return `${organisationName} has no approved bill due by ${day} that is not already in a run.`;
	const heading = `Approved bills due by ${day}, by payee (${formatPoundsAndPence(draft.total)} in all); tick payees by name:`;
	return [heading, ...payees.map(payeeLine)].join('\n');
}

/** What a run pays and what is left, in one sentence. */
export function describeRunningTotals(totals: RunningTotals): string {
	return `In this run ${formatPoundsAndPence(totals.paid)}; left to pay ${formatPoundsAndPence(totals.leftToPay)}.`;
}

function approvalWords(run: PayRun): string {
	const { approvedAt } = run;
	if (approvedAt === null) return '';
	return `, approved by ${run.approvedByName} on ${formatUkDateTime(approvedAt)}`;
}

function runLine(run: PayRun): string {
	const drawn = `drawn up by ${run.drawnUpByName} on ${formatUkDateTime(run.drawnUpAt)}${approvalWords(run)}`;
	const pays = `${formatPoundsAndPence(run.total)} over ${run.billCount} bill(s)`;
	return `- Pays on ${formatBritishDate(run.payOn)}: ${pays}; ${payRunStatusLabels[run.status]}, ${drawn}. [payRunId ${run.id}]`;
}

/** The organisation's pay runs, the latest day first. */
export function describePayRuns(organisationName: string, runs: PayRun[]): string {
	if (runs.length === 0) return `${organisationName} has drawn up no pay run yet.`;
	return [`${organisationName}'s pay runs, the latest day first:`, ...runs.map(runLine)].join('\n');
}

function payRunLine(line: PayRunLine): string {
	const paid = line.paidOn === null ? 'not paid yet' : `paid ${formatBritishDate(line.paidOn)}`;
	return `- ${line.payee}: ${line.description}, ${formatPoundsAndPence(line.amount)}; ${paid}. [expenseId ${line.expenseId}]`;
}

/** One run with each of its bills and whether it is paid, as the connector answers it. */
export function describePayRun({ run, lines }: PayRunInFull): string {
	return [runLine(run), ...lines.map(payRunLine)].join('\n');
}
