/** The books settings a test holds: the settings row, and the highest invoice raised so far. */
export type BooksSettingsWorld = { settingsRow: Record<string, unknown> | null; highestInvoice: { invoice_number: number } | null };

/** A stand-in for the books settings tables: reads answer from the world, and each upsert is kept and laid over the row and the column defaults. */
export function booksSettingsDatabase(books: BooksSettingsWorld, upserts: Record<string, unknown>[], columnDefaults: Record<string, unknown> = {}) {
	return {
		from: (table: string) => {
			const answer = table === 'books_invoices' ? books.highestInvoice : books.settingsRow;
			const chain = {
				select: () => chain,
				eq: () => chain,
				order: () => chain,
				limit: () => chain,
				maybeSingle: () => chain,
				upsert: (row: Record<string, unknown>) => {
					upserts.push(row);
					books.settingsRow = { ...columnDefaults, ...books.settingsRow, ...row };
					return chain;
				},
				then: (resolve: (value: unknown) => unknown) => resolve({ data: answer, error: null })
			};
			return chain;
		}
	};
}
