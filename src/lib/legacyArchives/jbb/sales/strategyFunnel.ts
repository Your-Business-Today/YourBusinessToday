import { numberOf } from '../labour/labourFigures';
import { LeadStages } from './salesWords';

/** How many leads a strategy found and how far they got, worked out from the leads as the portal counted them. */
export type StrategyFunnel = {
	leads: number;
	contacted: number;
	engaged: number;
	proposals: number;
	won: number;
	lost: number;
	nurture: number;
	pipelineValue: number;
	wonValue: number;
};

const parkedStages: string[] = [LeadStages.won, LeadStages.lost, LeadStages.nurture];

/** The funnel from a strategy's kept leads: a lead counts at every open stage it climbed past, as the portal counted it. */
export function strategyFunnelOf(leads: Record<string, string>[]): StrategyFunnel {
	const stages = leads.map((lead) => lead.Stage ?? '');
	const countAt = (stage: string) => stages.filter((kept) => kept === stage).length;
	const reached = (stage: string) => stages.filter((kept) => hasReached(kept, stage)).length;
	return {
		leads: leads.length,
		contacted: reached(LeadStages.contacted),
		engaged: reached(LeadStages.engaged),
		proposals: reached(LeadStages.proposal),
		won: countAt(LeadStages.won),
		lost: countAt(LeadStages.lost),
		nurture: countAt(LeadStages.nurture),
		pipelineValue: valueOf(leads.filter((lead) => !parkedStages.includes(lead.Stage ?? ''))),
		wonValue: valueOf(leads.filter((lead) => lead.Stage === LeadStages.won))
	};
}

/** The funnel's steps as the strategy page's Funnel panel listed them. */
export function funnelStepsOf(funnel: StrategyFunnel): { label: string; count: number; isWon: boolean }[] {
	return [
		{ label: 'Found', count: funnel.leads, isWon: false },
		{ label: 'Contacted', count: funnel.contacted, isWon: false },
		{ label: 'Engaged', count: funnel.engaged, isWon: false },
		{ label: 'Proposals', count: funnel.proposals, isWon: false },
		{ label: 'Won', count: funnel.won, isWon: true }
	];
}

function hasReached(kept: string, stage: string): boolean {
	if (kept === LeadStages.won) return true;
	if (kept === LeadStages.lost || kept === LeadStages.nurture) return false;
	return numberOf(kept) >= numberOf(stage);
}

function valueOf(leads: Record<string, string>[]): number {
	return leads.reduce((total, lead) => total + numberOf(lead.EstimatedValue), 0);
}
