import { totalOf } from './valuationFigures';
import { ElementTypes, paddedVariationRefOf, type StatementLine } from './statementLine';

const sectionNames: [string, string][] = [
	[ElementTypes.contractWorks, 'Contract Works'],
	[ElementTypes.provisionalSums, 'Provisional Sums (PC)'],
	[ElementTypes.contingencySums, 'Contingency Sums'],
	[ElementTypes.variations, 'Variations']
];

/** Lines under one heading: an area of the works, or one variation with its reference and title. */
export type StatementGroup = { key: string; heading: string; lines: StatementLine[]; amount: number; claimed: number };

/** One element of the statement, its lines grouped, with what its counting lines are worth and have claimed. */
export type StatementSection = { key: string; name: string; lineCount: number; claimed: number; total: number; groups: StatementGroup[] };

/** The statement's sections in the portal's order, an element with no lines left out. */
export function statementSectionsOf(lines: StatementLine[]): StatementSection[] {
	const ordered = [...lines].sort((first, second) => first.displayOrder - second.displayOrder);
	return sectionNames
		.map(([elementType, name]) => sectionOf(elementType, name, ordered.filter((line) => line.elementType === elementType)))
		.filter((section) => section.lineCount > 0);
}

/** What the counting lines are worth: Declined and TBC lines are shown but never added in. */
export function countingAmountOf(lines: StatementLine[]): number {
	return totalOf(countingOf(lines), (line) => line.amount);
}

/** What the counting lines have claimed to date. */
export function countingClaimedOf(lines: StatementLine[]): number {
	return totalOf(countingOf(lines), (line) => line.claimed);
}

function sectionOf(elementType: string, name: string, lines: StatementLine[]): StatementSection {
	return {
		key: elementType,
		name,
		lineCount: lines.length,
		claimed: countingClaimedOf(lines),
		total: countingAmountOf(lines),
		groups: groupsOf(lines)
	};
}

function groupsOf(lines: StatementLine[]): StatementGroup[] {
	const groups = new Map<string, StatementLine[]>();
	for (const line of lines) {
		const heading = headingOf(line);
		groups.set(heading, [...(groups.get(heading) ?? []), line]);
	}
	return [...groups].map(([heading, grouped]) => ({
		key: heading,
		heading,
		lines: grouped,
		amount: countingAmountOf(grouped),
		claimed: countingClaimedOf(grouped)
	}));
}

function headingOf(line: StatementLine): string {
	if (!line.isVariation) return line.sectionName;
	const reference = paddedVariationRefOf(line.variationRef);
	return line.variationTitle === '' ? reference : `${reference} — ${line.variationTitle}`;
}

function countingOf(lines: StatementLine[]): StatementLine[] {
	return lines.filter((line) => line.isCounting);
}
