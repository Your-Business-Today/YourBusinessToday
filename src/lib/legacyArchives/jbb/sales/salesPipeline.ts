import { inWholePounds } from '../requests/wholePounds';
import { LeadStages, openStages, stageMeaningOf, stageNameOf, stageWeights } from './leadStageWords';
import type { PipelineCard } from './pipelineCards';

/** One open stage of the board: its cards, longest at the stage first, and what they add up to. */
export type PipelineColumn = { stage: string; name: string; meaning: string; weightText: string; cards: PipelineCard[]; cardCount: number; total: number; weightedTotal: number };

/** A closed or parked stage in the foot row. */
export type PipelineOutcome = { stage: string; name: string; meaning: string; emptyText: string; cards: PipelineCard[]; cardCount: number; total: number };

const recentOutcomeDays = 90;
const dayInMilliseconds = 86_400_000;
const footStages = [LeadStages.won, LeadStages.lost, LeadStages.nurture];
const percent = new Intl.NumberFormat('en-GB', { style: 'percent', maximumFractionDigits: 0 });

/** The board as the portal laid it out on the day the export was taken: a column per open stage, and Won, Lost and Nurture beneath. */
export function salesPipelineOf(cards: PipelineCard[], exportBuiltAt: string) {
	const columns = openStages.map((stage) => columnOf(stage, cards));
	const outcomes = footStages.map((stage) => outcomeOf(stage, cards, exportBuiltAt));
	return { columns, outcomes, tiles: pipelineTilesOf(columns) };
}

function columnOf(stage: string, cards: PipelineCard[]): PipelineColumn {
	const atStage = cards.filter((card) => card.stage === stage).sort((first, second) => second.daysAtStage - first.daysAtStage);
	const total = totalOf(atStage);
	const weight = stageWeights[stage] ?? 0;
	return { stage, name: stageNameOf(stage), meaning: stageMeaningOf(stage), weightText: percent.format(weight), cards: atStage, cardCount: atStage.length, total, weightedTotal: total * weight };
}

function outcomeOf(stage: string, cards: PipelineCard[], exportBuiltAt: string): PipelineOutcome {
	const windowStart = Date.parse(exportBuiltAt) - recentOutcomeDays * dayInMilliseconds;
	const isNurture = stage === LeadStages.nurture;
	const atStage = cards
		.filter((card) => card.stage === stage)
		.filter((card) => isNurture || Date.parse(card.stageChangedAt) >= windowStart)
		.sort((first, second) => Date.parse(second.stageChangedAt) - Date.parse(first.stageChangedAt));
	const emptyText = isNurture ? 'Nobody parked.' : `None in the last ${recentOutcomeDays} days.`;
	return { stage, name: stageNameOf(stage), meaning: stageMeaningOf(stage), emptyText, cards: atStage, cardCount: atStage.length, total: totalOf(atStage) };
}

function pipelineTilesOf(columns: PipelineColumn[]) {
	const cards = columns.flatMap((column) => column.cards);
	const weighted = columns.reduce((total, column) => total + column.weightedTotal, 0);
	return [
		{ label: 'Open leads', value: String(cards.length) },
		{ label: 'Open pipeline', value: wholePoundsOf(totalOf(cards)) },
		{ label: 'Weighted pipeline', value: wholePoundsOf(weighted) },
		{ label: 'Need attention', value: String(cards.filter(({ needsAttention }) => needsAttention).length) }
	];
}

/** A card's or a column's sum in whole pounds, as the board wrote it. */
export const wholePoundsOf = (amount: number): string => inWholePounds(String(amount));

function totalOf(cards: PipelineCard[]): number {
	return cards.reduce((total, card) => total + (card.value ?? 0), 0);
}
