import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { boxColumnsOf } from './filedVatReturnRow';
import { filedVatPeriodErrorCode } from '../filedVatPeriod';
import { vatReturnBoxesOf } from '$lib/data/books/vatReturn/vatReturnBoxes';

const migration = readFileSync('migrations/0442_books_vat_returns.sql', 'utf8');

describe('migration 0442, the filed VAT returns and the lock on their periods', () => {
	it('keeps a column for every box the server files', () => {
		const columns = Object.keys(boxColumnsOf(vatReturnBoxesOf([])));
		for (const column of columns) {
			expect(migration).toContain(`\t${column} numeric(12, `);
			expect(migration).toContain(`(filed ->> '${column}')::numeric`);
		}
	});

	it('locks every journal and journal line dated in a filed period, with the code the server turns into a refusal', () => {
		expect(migration).toContain('before insert or update or delete on public.books_journals');
		expect(migration).toContain('before insert or update or delete on public.books_journal_lines');
		expect(migration.match(new RegExp(`errcode = '${filedVatPeriodErrorCode}'`, 'g'))).toHaveLength(2);
	});
});
