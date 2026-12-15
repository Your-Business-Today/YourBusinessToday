import { leadHrefOf, type ArchivedLead } from './archivedLead';
import { lostEstimateStatus } from './leadWords';
import { nextActionOf, nextActionTextOf, type LeadActivity } from './leadTimeline';
import type { ArchivedEstimate } from './archivedEstimate';

/** One lead on the pipeline board as the portal drew its card. */
export type PipelineCard = {
	leadId: string;
	reference: string;
	href: string;
	name: string;
	stage: string;
	value: number | null;
	valueTitle: string;
	ownerName: string;
	stageChangedAt: string;
	daysAtStage: number;
	nextActionText: string;
	needsAttention: boolean;
	lostReason: string;
};

const dayInMilliseconds = 86_400_000;

/** A lead's card: its live estimate's total once one is priced, else the value guessed on the lead, and the next action off its timeline. */
export function pipelineCardOf(lead: ArchivedLead, activities: LeadActivity[], liveEstimateTotal: number | null, exportBuiltAt: string): PipelineCard {
	const nextAction = nextActionOf(activities, exportBuiltAt);
	const isPriced = liveEstimateTotal !== null && liveEstimateTotal > 0;
	const guessed = lead.estimatedValue === '' ? null : Number(lead.estimatedValue);
	return {
		leadId: lead.leadId,
		reference: lead.reference,
		href: leadHrefOf(lead.leadId),
		name: lead.name,
		stage: lead.stage,
		value: isPriced ? liveEstimateTotal : guessed,
		valueTitle: valueTitleOf(isPriced, guessed),
		ownerName: lead.ownerName,
		stageChangedAt: lead.stageChangedAt,
		daysAtStage: Math.max(0, Math.floor((Date.parse(exportBuiltAt) - Date.parse(lead.stageChangedAt)) / dayInMilliseconds)),
		nextActionText: nextActionTextOf(nextAction),
		needsAttention: nextAction === null || nextAction.isOverdue,
		lostReason: lead.lostReason
	};
}

/** Each lead's live estimate total: the latest priced estimate that was not lost. */
export function liveEstimateTotalsOf(estimates: ArchivedEstimate[]): Map<string, number> {
	const priced = estimates.filter(({ status, total }) => status !== lostEstimateStatus && total !== '');
	const latest = new Map<string, ArchivedEstimate>();
	for (const estimate of priced) {
		const kept = latest.get(estimate.leadId);
		if (kept === undefined || estimate.number > kept.number) latest.set(estimate.leadId, estimate);
	}
	return new Map([...latest].map(([leadId, estimate]) => [leadId, Number(estimate.total)]));
}

/** The words a card gave its time at the stage. */
export const daysAtStageTextOf = (days: number): string => (days === 1 ? '1 day at stage' : `${days} days at stage`);

function valueTitleOf(isPriced: boolean, guessed: number | null): string {
	if (isPriced) return "The live estimate's total";
	if (guessed !== null) return 'Estimated on the lead — no estimate priced yet';
	return 'No value yet';
}
