/** A row of a stand-in books table, by column. */
export type Row = Record<string, unknown>;

/** The value at a column, or at a joined table's column written as books_journals.journal_date. */
export function valueAt(row: Row, column: string): unknown {
	const [table, joinedColumn] = column.split('.');
	if (joinedColumn === undefined) return row[column];
	const joined = row[table] as Row | undefined;
	return joined?.[joinedColumn];
}

const insertedIdDigits = 12;

/** The id the stand-in gives the nth row it inserts, counting from one across every table, shaped as the database's. */
export function insertedId(count: number): string {
	return `00000000-0000-4000-8000-${String(count).padStart(insertedIdDigits, '0')}`;
}
