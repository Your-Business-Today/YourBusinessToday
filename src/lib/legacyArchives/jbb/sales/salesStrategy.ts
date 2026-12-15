import type { BadgeTone } from '$lib/components/site/badgeTones';
import { keptDateOf } from '../variations/variationReadings';
import { archiveHref } from '../jbbArchiveSite';
import { audienceNameOf, channelNameOf, researchStatusNameOf, StrategyStatuses, strategyStatusNameOf, strategyStatusToneOf } from './salesWords';

/** One sales strategy as the portal's SalesStrategies table kept it, in the words its pages used. */
export type ArchivedStrategy = {
	strategyId: string;
	name: string;
	brief: string;
	audienceName: string;
	channelName: string;
	targetArea: string;
	hypothesis: string;
	evidence: string;
	proposition: string;
	approachPlan: string;
	planGeneratedAt: string;
	statusKept: string;
	statusName: string;
	statusTone: BadgeTone;
	researchLine: string;
	researchCompletedAt: string;
	researchError: string;
	researchFindings: string;
	ownerEmail: string;
	createdAt: string;
};

const researchComplete = '3';
const researchFailed = '4';
const statusRanks: Record<string, number> = { [StrategyStatuses.active]: 0, [StrategyStatuses.draft]: 1, [StrategyStatuses.paused]: 2 };
const lastRank = 3;

/** A strategy from its kept row. */
export function archivedStrategyOf(fields: Record<string, string>): ArchivedStrategy {
	const status = fields.Status ?? '';
	return {
		strategyId: fields.StrategyId ?? '',
		name: fields.Name ?? '',
		brief: fields.Brief ?? '',
		audienceName: audienceNameOf(fields.Audience ?? ''),
		channelName: channelNameOf(fields.Channel ?? ''),
		targetArea: (fields.TargetArea ?? '').trim(),
		hypothesis: fields.Hypothesis ?? '',
		evidence: fields.Evidence ?? '',
		proposition: fields.Proposition ?? '',
		approachPlan: fields.ApproachPlan ?? '',
		planGeneratedAt: fields.PlanGeneratedAt ?? '',
		statusKept: status,
		statusName: strategyStatusNameOf(status),
		statusTone: strategyStatusToneOf(status),
		researchLine: researchLineOf(fields),
		researchCompletedAt: fields.ResearchCompletedAt ?? '',
		researchError: fields.ResearchStatus === researchFailed ? (fields.ResearchError ?? '') : '',
		researchFindings: fields.ResearchFindings ?? '',
		ownerEmail: fields.OwnerEmail ?? '',
		createdAt: fields.CreatedAt ?? ''
	};
}

/** The strategies as the portal listed them: Active first, then Draft, Paused and Retired, newest first within each. */
export function strategiesInPortalOrder(strategies: ArchivedStrategy[]): ArchivedStrategy[] {
	const rankOf = (strategy: ArchivedStrategy) => statusRanks[strategy.statusKept] ?? lastRank;
	return [...strategies].sort((first, second) => rankOf(first) - rankOf(second) || second.createdAt.localeCompare(first.createdAt));
}

/** The line under a strategy's name: its audience, its channel and, where one was written, its area. */
export function strategyLineOf(strategy: ArchivedStrategy): string {
	const parts = [strategy.audienceName, strategy.channelName, strategy.targetArea];
	return parts.filter((part) => part !== '').join(' · ');
}

/** What a strategy's card said about it: its hypothesis, else its brief. */
export function strategySummaryOf(strategy: ArchivedStrategy): string {
	const hypothesis = strategy.hypothesis.trim();
	if (hypothesis !== '') return hypothesis;
	const brief = strategy.brief.trim();
	return brief === '' ? 'No brief written yet.' : brief;
}

/** The address of the strategies page in the archive. */
export const strategiesHref = archiveHref('/sales/strategies');

/** The address of one strategy in the archive. */
export const strategyHrefOf = (strategyId: string): string => archiveHref(`/sales/strategies/${strategyId}`);

function researchLineOf(fields: Record<string, string>): string {
	const status = fields.ResearchStatus ?? '';
	if (status !== researchComplete) return researchStatusNameOf(status);
	return `Researched ${keptDateOf(fields.ResearchCompletedAt ?? '')}`;
}
