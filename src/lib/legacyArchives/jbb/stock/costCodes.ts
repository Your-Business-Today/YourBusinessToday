import type { KeptRow } from '../financials/financialsExport';
import { isKeptTrue, numberOf } from '../labour/labourFigures';

/** One code of the cost code master, as the portal's Our cost codes tab showed it. */
export type CostCodeRow = { code: string; name: string; sortOrder: string; isActive: boolean };

/** The cost code master in its sort order, the retired codes only when asked for, as the portal's Show retired tick did. */
export function costCodesOf(centres: KeptRow[], isShowingRetired: boolean): CostCodeRow[] {
	const rows = [...centres].sort((first, second) => numberOf(first.SortOrder) - numberOf(second.SortOrder)).map(costCodeOf);
	if (isShowingRetired) return rows;
	return rows.filter((row) => row.isActive);
}

function costCodeOf(centre: KeptRow): CostCodeRow {
	const { Code = '', Name = '', SortOrder = '' } = centre;
	return { code: Code, name: Name, sortOrder: SortOrder, isActive: isKeptTrue(centre.IsActive) };
}
