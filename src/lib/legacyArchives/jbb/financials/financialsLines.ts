import { isKeptTrue, numberOf } from '../labour/labourFigures';
import { CentreFigures } from './centreFigures';
import { codesAcross } from './codeSums';
import { costCentreSummariesOf } from './costCentreSummary';
import type { FinancialsExport, KeptRow } from './financialsExport';
import { lineFiguresOf, type LineFigures } from './lineFigures';
import { committedByCode } from './workOrderCommitments';

/** One line of the financials table: a cost centre, a code the master does not know, or a roll-up. */
export interface FinancialsLine {
	key: string;
	code: string;
	name: string;
	isGroup: boolean;
	codes: string[];
	figures: LineFigures;
	isInPlay: boolean;
	isLocked: boolean;
}

/** What names a line, before its figures are worked out. */
type LineHeading = Pick<FinancialsLine, 'key' | 'code' | 'name' | 'isGroup' | 'codes'>;

/** The project's financials: every line, in the portal's own default order, and the total. */
export interface Financials {
	lines: FinancialsLine[];
	total: LineFigures;
	pendingLabour: number;
}

/** The Financials tab as the portal showed it, worked out from the kept rows. */
export function financialsOf(kept: FinancialsExport): Financials {
	const summaries = costCentreSummariesOf(kept);
	const committed = committedByCode(kept);
	const figures = new CentreFigures(summaries, committed);
	const codesWithFigures = codesAcross([committed]).concat(summaries.map((summary) => summary.code));
	const lines = linesOf(kept, uniqueIgnoringCase(codesWithFigures)).map((line) => lineWithFigures(line, lineFiguresOf(figures, line.codes)));
	return {
		lines: lines.sort((first, second) => byName(first.name, second.name)),
		total: lineFiguresOf(figures, uniqueIgnoringCase(codesWithFigures)),
		pendingLabour: summaries.reduce((total, summary) => total + summary.pendingLabour, 0)
	};
}

function lineWithFigures(line: LineHeading, lineFigures: LineFigures): FinancialsLine {
	return { ...line, figures: lineFigures, isInPlay: line.isGroup || lineFigures.hasAnyValue, isLocked: lineFigures.isAllFinalised };
}

function linesOf(kept: FinancialsExport, codesWithFigures: string[]): LineHeading[] {
	const groups = groupsOf(kept);
	const grouped = new Set(groups.flatMap((group) => group.codes).map(lowered));
	const centres = activeCentresOf(kept).filter((centre) => !grouped.has(lowered(centre.Code)));
	const known = new Set(activeCentresOf(kept).map((centre) => lowered(centre.Code)));
	const unmatched = codesWithFigures
		.filter((code) => !known.has(lowered(code)) && !grouped.has(lowered(code)))
		.sort(byName);
	return [
		...centres.map((centre) => ({ key: centre.Code, code: centre.Code, name: centre.Name ?? '', isGroup: false, codes: [centre.Code] })),
		...unmatched.map((code) => ({ key: code, code, name: '', isGroup: false, codes: [code] })),
		...groups.map((group) => ({ key: group.id, code: '', name: group.name, isGroup: true, codes: group.codes }))
	];
}

function activeCentresOf(kept: FinancialsExport): KeptRow[] {
	return kept.costCentres
		.filter((centre) => isKeptTrue(centre.IsActive))
		.sort((first, second) => numberOf(first.SortOrder) - numberOf(second.SortOrder));
}

function groupsOf(kept: FinancialsExport): { id: string; name: string; codes: string[] }[] {
	return kept.costCentreGroups
		.filter((group) => group.ProjectId === kept.projectId)
		.map((group) => ({
			id: group.CostCentreGroupId,
			name: group.Name ?? '',
			codes: kept.costCentreGroupMembers
				.filter((member) => member.CostCentreGroupId === group.CostCentreGroupId)
				.map((member) => member.CostCode)
		}));
}

function uniqueIgnoringCase(codes: string[]): string[] {
	const seen = new Map<string, string>();
	for (const code of codes) if (!seen.has(lowered(code))) seen.set(lowered(code), code);
	return [...seen.values()];
}

function lowered(code: string): string {
	return code.toLowerCase();
}

function byName(first: string, second: string): number {
	const [left, right] = [lowered(first), lowered(second)];
	if (left === right) return 0;
	return left < right ? -1 : 1;
}
