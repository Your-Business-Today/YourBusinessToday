import { isKeptTrue, numberOf } from '../labour/labourFigures';
import type { FinancialsExport, KeptRow } from './financialsExport';

/** What names a line of the financials table, before its figures are worked out. */
export interface LineHeading {
	key: string;
	code: string;
	name: string;
	isGroup: boolean;
	codes: string[];
}

/** The table's lines: the active centres no roll-up holds, then codes the master does not know, then the roll-ups. */
export function lineHeadingsOf(kept: FinancialsExport, codesWithFigures: string[]): LineHeading[] {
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

/** Each code once, compared without regard to case, as first spelled. */
export function uniqueIgnoringCase(codes: string[]): string[] {
	const seen = new Map<string, string>();
	for (const code of codes) if (!seen.has(lowered(code))) seen.set(lowered(code), code);
	return [...seen.values()];
}

/** Two names in the portal's order: alphabetical, without regard to case. */
export function byName(first: string, second: string): number {
	const [left, right] = [lowered(first), lowered(second)];
	if (left === right) return 0;
	return left < right ? -1 : 1;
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

function lowered(code: string): string {
	return code.toLowerCase();
}
