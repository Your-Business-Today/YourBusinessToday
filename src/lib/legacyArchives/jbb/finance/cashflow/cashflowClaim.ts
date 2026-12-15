import { numberOf } from '../../labour/labourFigures';
import { costCentreSummariesOf } from '../../financials/costCentreSummary';
import type { FinancialsExport, KeptRow } from '../../financials/financialsExport';
import { latestClaimOf } from '../../financials/salesAndClaims';
import { invoiceTotalsOf, type ArchivedValuationInvoice } from '../../valuations/archivedValuationInvoice';
import type { ContractConclusion } from '../profit/concludedProfit';
import { valuationStandingOf } from '../profit/profitValuation';
import { stillForecast } from './cashflowConclusion';
import { retentionScheduleOf, type RetentionSchedule } from './retentionSchedule';

/** The statement's claim side: the claim, the cash allocated against it and what is left to invoice. */
export type ClaimSide = {
	projectClaim: number;
	cashReceived: number;
	retentionOutstanding: number;
	cashAllocated: number;
	retentionPercent: number;
	retentionStillToWithhold: number;
	invoicedAwaitingPayment: number;
	leftToClaim: number;
	schedule: RetentionSchedule | null;
};

/** What the claim side is read from. */
export type ClaimSources = {
	kept: FinancialsExport;
	invoices: ArchivedValuationInvoice[];
	retentionTerms: KeptRow | null;
	conclusion: ContractConclusion | null;
};

const wholePercent = 100;

/** The claim side as the portal's Cashflow tab worked it out. */
export function claimSideOf({ kept, invoices, retentionTerms, conclusion }: ClaimSources): ClaimSide {
	const { paid, invoiced } = invoiceTotalsOf(invoices);
	const reach = valuationReachOf(kept);
	const schedule = retentionTerms === null ? null : retentionScheduleOf(retentionTerms, reach, conclusion);
	const retentionOutstanding = schedule?.outstanding ?? 0;
	const retentionPercent = numberOf(retentionTerms?.RetentionPercent);
	const contractSales = costCentreSummariesOf(kept).reduce((total, summary) => total + summary.sales, 0);
	const stillToWithhold = (Math.max(0, contractSales - reach.worksComplete) * retentionPercent) / wholePercent;
	const retentionStillToWithhold = stillForecast(conclusion, stillToWithhold);
	const invoicedAwaitingPayment = invoiced - paid;
	const isConcluded = conclusion !== null;
	return {
		projectClaim: isConcluded ? invoiced + retentionOutstanding : contractSales,
		cashReceived: paid,
		retentionOutstanding,
		cashAllocated: paid + retentionOutstanding,
		retentionPercent,
		retentionStillToWithhold,
		invoicedAwaitingPayment,
		leftToClaim: isConcluded ? invoicedAwaitingPayment : contractSales - paid - retentionOutstanding - retentionStillToWithhold,
		schedule
	};
}

function valuationReachOf(kept: FinancialsExport) {
	const latestClaim = latestClaimOf(kept.claims);
	const claimId = latestClaim?.ValuationClaimId;
	const claimLines = kept.claimLines.filter((claimLine) => claimLine.ValuationClaimId === claimId);
	const standing = valuationStandingOf(kept.valuationLines, latestClaim, claimLines);
	return { worksComplete: standing.worksComplete, revisedSum: standing.contractSum + standing.netVariations };
}
