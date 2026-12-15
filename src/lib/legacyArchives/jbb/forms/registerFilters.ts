import { tabNamedIn } from '$lib/components/workspace/tabOfAddress';

const filterQuery = 'show';

/** One of a register's filter chips: its key in the address, its words, which rows it keeps, and whether it shows their count. */
export type RegisterFilter<Row> = { key: string; label: string; keeps: (row: Row) => boolean; isCounted: boolean };

/** The filter the address asks for, the register's first when it names none the register has. */
export function filterAskedFor<Row>(url: URL, filters: RegisterFilter<Row>[]): RegisterFilter<Row> {
	const keys = filters.map(({ key }) => key);
	const asked = tabNamedIn(url, filterQuery, keys, keys[0]);
	return filters.find(({ key }) => key === asked) ?? filters[0];
}

/** The chips as tabs, the first at the register's own address and each counted one with its count. */
export function filterTabsOf<Row>(filters: RegisterFilter<Row>[], rows: Row[]) {
	return filters.map((filter, place) => ({
		key: filter.key,
		label: filter.label,
		count: filter.isCounted ? rows.filter(filter.keeps).length : null,
		href: place === 0 ? '?' : `?${filterQuery}=${filter.key}`
	}));
}

/** Keeps every row. */
export const keepsEveryRow = (): boolean => true;
