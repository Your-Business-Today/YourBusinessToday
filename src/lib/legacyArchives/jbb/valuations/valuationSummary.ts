import { keptAmountOf, percentOf, totalOf } from './valuationFigures';
import type { ArchivedClaim } from './archivedClaim';
import type { StatementLine } from './statementLine';

/** One line of the valuation summary; a total is set apart as the portal set it. */
export type SummaryRow = { label: string; amount: number; isTotal: boolean };

/** The deposit's standing at the claim: what was invoiced, what has been released and what is still to release. */
export type DepositBalance = { percent: number; invoiced: number; releasedToDate: number; stillToRelease: number };

const percentHundred = 100;

/** The valuation summary from the claim's kept footer, the deposit lines shown only where the contract took a deposit. */
export function summaryRowsOf(claim: ArchivedClaim): SummaryRow[] {
	const { fields } = claim;
	const amount = (column: string) => keptAmountOf(fields, column);
	const row = (label: string, column: string, isTotal = false) => ({ label, amount: amount(column), isTotal });
	return [
		row('Original contract sum', 'ContractSum'),
		row('Net variations', 'NetVariations'),
		row('Revised contract sum', 'RevisedContractSum', true),
		row('Total works complete', 'TotalWorksComplete'),
		row(`Retention held (${percentOf(amount('RetentionPercent'))})`, 'RetentionHeld'),
		row(`Retention released (${percentOf(amount('RetentionReleasePercent'))})`, 'RetentionReleased'),
		row('Certified to date', 'CertifiedToDate'),
		...depositRowsOf(claim),
		row('Payment due (ex VAT)', 'PaymentDueExVat', true)
	];
}

/** The deposit at the claim, released as the contract-side works are complete; none where no deposit was invoiced. */
export function depositBalanceOf(claim: ArchivedClaim, lines: StatementLine[]): DepositBalance | null {
	const { fields } = claim;
	const percent = keptAmountOf(fields, 'DepositPercent');
	const invoiced = (keptAmountOf(fields, 'ContractSum') * percent) / percentHundred;
	if (invoiced <= 0) return null;
	const contractSide = lines.filter((line) => line.isCounting && !line.isVariation);
	const contractWorksComplete = totalOf(contractSide, (line) => line.claimed);
	const earned = Math.min((contractWorksComplete * percent) / percentHundred, invoiced);
	const releasedToDate = Math.min(invoiced, Math.max(earned, keptAmountOf(fields, 'DepositReleasedOpening')));
	return { percent, invoiced, releasedToDate, stillToRelease: invoiced - releasedToDate };
}

function depositRowsOf(claim: ArchivedClaim): SummaryRow[] {
	const { fields } = claim;
	const percent = keptAmountOf(fields, 'DepositPercent');
	const released = keptAmountOf(fields, 'DepositReleased');
	const hasDeposit = percent > 0 || released !== 0;
	if (!hasDeposit) return [];
	const beforeDeposit = keptAmountOf(fields, 'PaymentDueExVat') + released;
	return [
		{ label: 'Payment due before deposit (ex VAT)', amount: beforeDeposit, isTotal: false },
		{ label: `Less deposit released (${percentOf(percent)})`, amount: released, isTotal: false }
	];
}
