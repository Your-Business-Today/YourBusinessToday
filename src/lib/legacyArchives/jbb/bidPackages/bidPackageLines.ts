import { isOfPackage } from './bidPackageRecords';
import type { KeptBidPackages } from './keptBidPackages';
import type { KeptRow } from '../financials/financialsExport';
import { numberOf } from '../labour/labourFigures';

const unspecifiedTrade = 'Unspecified';
const coverageCodes = { contractLine: '1', variation: '2' } as const;
const noBoqLine = 'Contract line';
const noCostCentre = 'Cost centre';
const noVariation = 'Variation';
const notLinked = 'Not linked';

/** One scope line on a package, as the Line items table showed it. */
export type BidPackageLine = { lineItemId: string; description: string; unit: string; quantity: string; costCode: string; costCodeTitle: string; coveredBy: string };

/** A trade's lines on the package. */
export type BidPackageLineGroup = { trade: string; lines: BidPackageLine[] };

/** A package's line items grouped by trade, the trades in name order, each in the package's own order. */
export function lineGroupsOf(kept: KeptBidPackages, bidPackageId: string): BidPackageLineGroup[] {
	const rows = kept.lineItems.filter((fields) => isOfPackage(fields, bidPackageId)).sort((first, second) => numberOf(first.SortOrder) - numberOf(second.SortOrder));
	const groups = new Map<string, BidPackageLine[]>();
	for (const fields of rows) {
		const trade = (fields.Trade ?? '').trim() || unspecifiedTrade;
		groups.set(trade, [...(groups.get(trade) ?? []), lineOf(fields, kept)]);
	}
	return [...groups].sort(([first], [second]) => first.localeCompare(second)).map(([trade, lines]) => ({ trade, lines }));
}

function lineOf(fields: KeptRow, kept: KeptBidPackages): BidPackageLine {
	const costCode = (fields.CostCode ?? '').trim();
	const centre = kept.costCentres.find((row) => row.Code === costCode);
	return {
		lineItemId: fields.LineItemId ?? '',
		description: fields.Description ?? '',
		unit: fields.Unit ?? '',
		quantity: fields.Quantity ?? '',
		costCode,
		costCodeTitle: centre === undefined ? costCode : `${costCode} — ${centre.Name ?? ''}`,
		coveredBy: coverageOf(fields, costCode, kept)
	};
}

function coverageOf(fields: KeptRow, costCode: string, kept: KeptBidPackages): string {
	const coverage = fields.Coverage ?? '';
	if (coverage === coverageCodes.variation) return variationCoverageOf(fields.VariationOrderQuoteId ?? '', kept);
	if (coverage !== coverageCodes.contractLine) return notLinked;
	const boqLineId = fields.BoqLineItemId ?? '';
	if (boqLineId === '') return costCode === '' ? noCostCentre : `CC · ${costCode}`;
	const boqLine = kept.boqLines.find((row) => sameId(row.BoqLineItemId, boqLineId));
	return boqLine === undefined ? noBoqLine : `BoQ · ${boqLine.Description ?? ''}`;
}

function variationCoverageOf(variationId: string, kept: KeptBidPackages): string {
	if (variationId === '') return noVariation;
	const variation = kept.variations.find((row) => sameId(row.VariationOrderQuoteId, variationId));
	if (variation === undefined) return noVariation;
	const number = numberOf(variation.Number);
	const displayNumber = number > 0 ? `V${number}` : '';
	return `${displayNumber} · ${variation.Title ?? ''}`;
}

function sameId(kept: string | undefined, id: string): boolean {
	return (kept ?? '').toLowerCase() === id.toLowerCase();
}
