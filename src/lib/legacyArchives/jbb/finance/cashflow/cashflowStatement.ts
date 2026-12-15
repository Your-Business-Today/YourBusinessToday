import type { FinancialsExport, KeptRow } from '../../financials/financialsExport';
import type { ArchivedValuationInvoice } from '../../valuations/archivedValuationInvoice';
import { conclusionOf } from '../profit/concludedProfit';
import { claimSideOf, type ClaimSide } from './cashflowClaim';
import { releaseStillToCome } from './cashflowConclusion';
import { costSideOf, type CostSide } from './cashflowCosts';
import { pendingVariationsOf, potentialValueOf, type PendingVariation } from './pendingVariations';
import type { RetentionRelease } from './retentionReleases';

/** What a project's cashflow statement is read from. */
export type CashflowSources = {
	projectFields: Record<string, string>;
	kept: FinancialsExport;
	invoices: ArchivedValuationInvoice[];
	retentionTerms: KeptRow | null;
	variations: KeptRow[];
	allProjects: KeptRow[];
};

/** The project's cashflow statement, as the portal's Cashflow tab showed it. */
export type CashflowStatement = {
	isConcluded: boolean;
	claim: ClaimSide;
	costs: CostSide;
	completionReleaseAddBack: number;
	finalReleaseAddBack: number;
	practicalCompletion: number;
	projectCompletion: number;
	withOverspendsBoughtBack: number;
	pendingVariations: PendingVariation[];
	potentialValue: number;
	potentialProjectCompletion: number;
};

/** The statement worked out from the kept rows. */
export function cashflowStatementOf(sources: CashflowSources): CashflowStatement {
	const conclusion = conclusionOf(sources.projectFields);
	const claim = claimSideOf({ ...sources, conclusion });
	const { schedule } = claim;
	const costs = costSideOf(sources.kept, sources.allProjects, conclusion);
	const completionReleaseAddBack = releaseStillToCome(conclusion, addBackOf(schedule?.completion));
	const finalReleaseAddBack = releaseStillToCome(conclusion, addBackOf(schedule?.final));
	const practicalCompletion = claim.leftToClaim - costs.drawdown - costs.workOrdersLeftToInvoice - costs.billsUnpaid + completionReleaseAddBack;
	const projectCompletion = practicalCompletion + finalReleaseAddBack;
	const pendingVariations = conclusion === null ? pendingVariationsOf(sources.variations) : [];
	const potentialValue = potentialValueOf(pendingVariations);
	return {
		isConcluded: conclusion !== null,
		claim,
		costs,
		completionReleaseAddBack,
		finalReleaseAddBack,
		practicalCompletion,
		projectCompletion,
		withOverspendsBoughtBack: projectCompletion + costs.availableToBuyBack,
		pendingVariations,
		potentialValue,
		potentialProjectCompletion: projectCompletion + potentialValue
	};
}

function addBackOf(release: RetentionRelease | undefined): number {
	if (release === undefined || release.isConfirmed) return 0;
	return release.amount;
}
