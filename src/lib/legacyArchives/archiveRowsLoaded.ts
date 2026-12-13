/** What a table's rows need for saying how far their load has got. */
export type RowsLoadedStanding = { declaredRowCount: number; loadedRowCount: number; hasArrived: boolean; isLoaded: boolean };

/** How far a table's rows are loaded, and whether they are the rows the export declared, in a phrase. */
export function describeRowsLoaded(table: RowsLoadedStanding): string {
	const { declaredRowCount, loadedRowCount } = table;
	if (!table.hasArrived) return 'Its CSV has not arrived';
	if (!table.isLoaded) return `${loadedRowCount} of ${declaredRowCount} rows loaded so far`;
	if (loadedRowCount === declaredRowCount) return `All ${declaredRowCount} rows loaded, as the export declared`;
	return `${loadedRowCount} rows loaded, but the export declared ${declaredRowCount}`;
}
