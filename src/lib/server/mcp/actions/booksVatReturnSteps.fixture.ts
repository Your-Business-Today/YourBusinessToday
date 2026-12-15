import { ledgerTables } from './booksLedgerDatabase.fixture';

type Row = Record<string, unknown>;

const filedVatPeriodErrorCode = 'YBVAT';

const filedReturnsOf = (organisationId: unknown): Row[] =>
	(ledgerTables.books_vat_returns ?? []).filter((filed) => filed.organisation_id === organisationId);

/** 0442's lock: a journal dated in a period whose VAT return is filed is refused, as the trigger refuses it. */
export function refuseInFiledVatPeriod(organisationId: unknown, journalDate: unknown): void {
	const day = String(journalDate);
	const locking = filedReturnsOf(organisationId).find((filed) => String(filed.period_start) <= day && day <= String(filed.period_end));
	if (locking === undefined) return;
	const message = `The VAT return for ${String(locking.period_start)} to ${String(locking.period_end)} is filed, so nothing dated in it can be posted, changed or deleted.`;
	throw { code: filedVatPeriodErrorCode, message };
}

/** 0442's file_books_vat_return: keeps the return, refusing a period that overlaps one already filed. */
export function fileVatReturnStep(args: Row): boolean {
	const filed = args.filed as Row;
	const overlapping = filedReturnsOf(args.target_organisation_id).find(
		(held) => String(held.period_start) <= String(filed.period_end) && String(held.period_end) >= String(filed.period_start)
	);
	if (overlapping !== undefined) {
		const message = `The VAT return for ${String(overlapping.period_start)} to ${String(overlapping.period_end)} is filed already, and this period overlaps it.`;
		throw { code: filedVatPeriodErrorCode, message };
	}
	const row = { ...filed, organisation_id: args.target_organisation_id, filed_at: '2026-12-14T10:00:00Z' };
	ledgerTables.books_vat_returns = [...(ledgerTables.books_vat_returns ?? []), row];
	return true;
}
