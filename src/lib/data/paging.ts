/** How many pages a list of this many items fills, never fewer than one. */
export function pageCountOf(itemCount: number, perPage: number): number {
	return Math.max(1, Math.ceil(itemCount / perPage));
}

/** The items shown on one page, counting pages from one. */
export function itemsOnPage<Item>(items: Item[], pageNumber: number, perPage: number): Item[] {
	const firstIndex = (pageNumber - 1) * perPage;
	return items.slice(firstIndex, firstIndex + perPage);
}
