import { BooksRefusal } from './booksRefusal';

/** The SQLSTATE the books raise when a journal is dated in a period whose VAT return is filed (migration 0442). */
export const filedVatPeriodErrorCode = 'YBVAT';

/** Refuses, in the database's own words, a write the books turned away because its date is in a filed VAT period. */
export function refuseFiledVatPeriod(failure: unknown): void {
	const { code, message } = (failure ?? {}) as { code?: unknown; message?: unknown };
	const isFiledVatPeriod = code === filedVatPeriodErrorCode;
	if (!isFiledVatPeriod) return;
	throw new BooksRefusal(String(message));
}
