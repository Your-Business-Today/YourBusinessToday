import type { MinuteEntry, MinuteEntryKind } from '$lib/data/receptionistMinutes/receptionistMinutes';

/** A company's minutes ledger, migration 0508: read and written by the server only. */
export const minuteEntriesTable = 'receptionist_minute_entries';

export const minuteEntryColumns = 'id, kind, minutes, invoice_id, call_seconds, recorded_at';

export type MinuteEntryRow = {
	id: string;
	kind: MinuteEntryKind;
	minutes: number;
	invoice_id: string | null;
	call_seconds: number | null;
	recorded_at: string;
};

export function fromMinuteEntryRow(row: MinuteEntryRow): MinuteEntry {
	return {
		id: row.id,
		kind: row.kind,
		minutes: row.minutes,
		invoiceId: row.invoice_id,
		callSeconds: row.call_seconds,
		recordedAt: row.recorded_at
	};
}
