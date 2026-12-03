type PagedRead = (firstRow: number, lastRow: number) => PromiseLike<{ data: Record<string, unknown>[] | null; error: unknown }>;

const rowsPerPage = 1000;

/** Every row a read gives, a page at a time, so the database's own cap on one answer never cuts the list short. */
export async function readEveryRow(readPage: PagedRead): Promise<Record<string, unknown>[]> {
	const rows: Record<string, unknown>[] = [];
	for (let firstRow = 0; ; firstRow += rowsPerPage) {
		const { data, error } = await readPage(firstRow, firstRow + rowsPerPage - 1);
		if (error) throw error;
		const page = data ?? [];
		rows.push(...page);
		if (page.length < rowsPerPage) return rows;
	}
}
