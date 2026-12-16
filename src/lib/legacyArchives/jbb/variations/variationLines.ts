import { numberOf } from '../labour/labourFigures';
import { ElementTypes } from '../valuations/statementLine';
import { totalOf } from '../valuations/valuationFigures';
import type { ArchivedVariation } from './archivedVariation';

/** One priced line of a variation, as its Line items table showed it. */
export type VariationLine = { position: number; costCode: string; description: string; quantity: number; rate: number; amount: number };

type PricedLine = Omit<VariationLine, 'position'>;

type DraftLine = { costCode?: string; description?: string; quantity?: number; rate?: number };

/** The variation's line items: once approved under its V-ref, the Valuation Report's lines under that ref; before, its own build-up. */
export function variationLinesOf(variation: ArchivedVariation, valuationLines: Record<string, string>[]) {
	const isOnTheReport = variation.isApproved && variation.variationRef !== '';
	const priced = isOnTheReport ? reportLinesOf(variation.variationRef, valuationLines) : draftLinesOf(variation.draftLinesJson);
	const lines = priced.map((line, position) => ({ position, ...line }));
	return { lines, total: totalOf(lines, (line) => line.amount), note: noteOf(variation, isOnTheReport) };
}

function reportLinesOf(variationRef: string, valuationLines: Record<string, string>[]): PricedLine[] {
	const underRef = valuationLines.filter((line) => isVariationLineUnder(line, variationRef));
	const inOrder = [...underRef].sort((first, second) => numberOf(first.DisplayOrder) - numberOf(second.DisplayOrder));
	return inOrder.map((line) => lineOf(line.CostCode ?? '', line.Description ?? '', numberOf(line.Quantity), numberOf(line.Rate)));
}

function isVariationLineUnder(line: Record<string, string>, variationRef: string): boolean {
	const isVariation = line.ElementType === ElementTypes.variations;
	return isVariation && line.VariationRef === variationRef;
}

function draftLinesOf(draftLinesJson: string): PricedLine[] {
	if (draftLinesJson.trim() === '') return [];
	const drafts: DraftLine[] = JSON.parse(draftLinesJson);
	return drafts.map((draft) => lineOf(draft.costCode ?? '', draft.description ?? '', draft.quantity ?? 0, draft.rate ?? 0));
}

function lineOf(costCode: string, description: string, quantity: number, rate: number): PricedLine {
	return { costCode, description, quantity, rate, amount: quantity * rate };
}

function noteOf(variation: ArchivedVariation, isOnTheReport: boolean): string {
	if (isOnTheReport) return `On the Valuation Report as ${variation.variationRef}`;
	return 'Written to the Valuation Report on approval';
}

/** The cost centres the variation's own staged build-up names, line by line. */
export function draftCostCodesOf(variation: ArchivedVariation): string[] {
	return draftLinesOf(variation.draftLinesJson).map((line) => line.costCode);
}
