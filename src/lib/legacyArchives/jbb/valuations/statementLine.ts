import { keptAmountOf } from './valuationFigures';

/** The valuation's four kinds of element, in the order the statement lists them. */
export const ElementTypes = { contractWorks: '0', provisionalSums: '1', contingencySums: '2', variations: '3' } as const;

const lineTypeLabels: Record<string, string> = { '1': 'Provisional sum', '2': 'Omit', '3': 'Declined', '4': 'TBC' };
const notCountingLineTypes = new Set(['3', '4']);
const digits = /\d+/;
const variationRefWidth = 2;

/** One line of a valuation statement: what it is, what it is worth, and how much of it has been claimed. */
export type StatementLine = {
	key: string;
	elementType: string;
	sectionName: string;
	variationRef: string;
	variationTitle: string;
	code: string;
	clientReference: string;
	description: string;
	comments: string;
	lineTypeLabel: string;
	quantity: number;
	unit: string;
	rate: number;
	amount: number;
	percentComplete: number;
	claimed: number;
	displayOrder: number;
	isCounting: boolean;
	isVariation: boolean;
};

/** A variation reference as the portal printed it, its number to two places: "V02"; as kept where it carries no number. */
export function paddedVariationRefOf(variationRef: string): string {
	const kept = variationRef.trim();
	const number = digits.exec(kept)?.[0];
	if (number === undefined) return kept;
	return `V${String(Number(number)).padStart(variationRefWidth, '0')}`;
}

/** A statement line from the row that describes it and the claim's entry against it; nothing claimed where no entry was made. */
export function statementLineOf(described: Record<string, string>, entry: Record<string, string> | undefined): StatementLine {
	const elementType = described.ElementType ?? ElementTypes.contractWorks;
	const isVariation = elementType === ElementTypes.variations;
	const lineType = described.LineType ?? '0';
	return {
		key: described.ClaimLineId ?? described.ValuationLineItemId ?? '',
		elementType,
		sectionName: textOf(described.SectionName),
		variationRef: textOf(described.VariationRef),
		variationTitle: textOf(described.VariationTitle),
		code: codeOf(described, isVariation),
		clientReference: textOf(described.ClientReference),
		description: descriptionOf(described, isVariation),
		comments: textOf(described.Comments),
		lineTypeLabel: lineTypeLabels[lineType] ?? '',
		quantity: keptAmountOf(described, 'Quantity'),
		unit: textOf(described.Unit),
		rate: keptAmountOf(described, 'Rate'),
		amount: keptAmountOf(described, 'LineAmount'),
		percentComplete: entry === undefined ? 0 : keptAmountOf(entry, 'PercentComplete'),
		claimed: entry === undefined ? 0 : keptAmountOf(entry, 'CumulativeClaimed'),
		displayOrder: keptAmountOf(described, 'DisplayOrder'),
		isCounting: !notCountingLineTypes.has(lineType),
		isVariation
	};
}

function codeOf(described: Record<string, string>, isVariation: boolean): string {
	const costCode = textOf(described.CostCode);
	const variationRef = paddedVariationRefOf(textOf(described.VariationRef));
	if (isVariation && variationRef !== '') return variationRef;
	if (isVariation) return costCode;
	return costCode === '' ? textOf(described.SectionCode) : costCode;
}

function descriptionOf(described: Record<string, string>, isVariation: boolean): string {
	const description = textOf(described.Description);
	if (description !== '') return description;
	return isVariation ? textOf(described.VariationTitle) : textOf(described.SectionName);
}

function textOf(kept: string | undefined): string {
	return (kept ?? '').trim();
}
