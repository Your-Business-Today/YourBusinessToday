import { isKeptTrue, numberOf, roundedToPence } from '../labour/labourFigures';

/** One priced line of an estimate's breakdown as the export kept it. */
export type BreakdownLine = {
	lineId: string;
	costCode: string;
	description: string;
	quantity: string;
	unit: string;
	unitPrice: string;
	total: string;
};

/** A heading of the breakdown with its lines in print order; a provisional one is an allowance. */
export type BreakdownSection = { name: string; isProvisional: boolean; lines: BreakdownLine[]; total: number };

type KeptLine = BreakdownLine & { section: string; sectionOrder: number; isProvisional: boolean; sortOrder: number };

/** An estimate's lines grouped into their sections in print order, each with what its lines add up to. */
export function breakdownOf(lineRows: Record<string, string>[]): BreakdownSection[] {
	const lines = lineRows.map(keptLineOf).sort((first, second) => first.sectionOrder - second.sectionOrder || first.sortOrder - second.sortOrder);
	const sections = new Map<string, BreakdownSection>();
	for (const line of lines) {
		const key = `${line.sectionOrder}\n${line.section}\n${line.isProvisional}`;
		const section = sections.get(key) ?? { name: line.section, isProvisional: line.isProvisional, lines: [], total: 0 };
		section.lines.push(line);
		section.total = roundedToPence(section.total + numberOf(line.total));
		sections.set(key, section);
	}
	return [...sections.values()];
}

/** What every section of a breakdown adds up to. */
export function breakdownTotalOf(sections: BreakdownSection[]): number {
	return roundedToPence(sections.reduce((total, section) => total + section.total, 0));
}

function keptLineOf(fields: Record<string, string>): KeptLine {
	return {
		lineId: fields.LineId ?? '',
		section: fields.Section ?? '',
		sectionOrder: numberOf(fields.SectionOrder),
		isProvisional: isKeptTrue(fields.SectionProvisional),
		sortOrder: numberOf(fields.SortOrder),
		costCode: fields.CostCode ?? '',
		description: fields.Description ?? '',
		quantity: fields.Quantity ?? '',
		unit: fields.Unit ?? '',
		unitPrice: fields.UnitPrice ?? '',
		total: fields.Total ?? ''
	};
}
