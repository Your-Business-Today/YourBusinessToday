import type { ServiceEndConfirmation, ServiceEndConfirmationState } from '$lib/data/serviceEnding/serviceEndConfirmation';
import type { ServiceEndDates } from '$lib/data/serviceEnding/serviceEndDates';

export const serviceEndTables = {
	confirmations: 'service_end_confirmations',
	sending: 'service_end_confirmation_sending'
} as const;

/** The limits of migration 0306's columns, stated once for the check before each write. */
export const serviceEndLimits = { longestHeldReason: 500, longestName: 200, longestEmail: 254, longestSubject: 200, longestBody: 5000 } as const;

export const confirmationColumns =
	'id, organisation_id, ends_on, state, held_reason, notice_on, last_invoice_on, export_until, final_export_by, deletion_on, ' +
	'accounts_close_on, deletion_days_after_export, recipient_contact_id, recipient_name, recipient_email, subject, body, recorded_at, sent_at';

export type ConfirmationRow = {
	id: string;
	organisation_id: string;
	ends_on: string;
	state: ServiceEndConfirmationState;
	held_reason: string;
	notice_on: string | null;
	last_invoice_on: string | null;
	export_until: string | null;
	final_export_by: string | null;
	deletion_on: string | null;
	accounts_close_on: string | null;
	deletion_days_after_export: number | null;
	recipient_contact_id: string | null;
	recipient_name: string | null;
	recipient_email: string | null;
	subject: string | null;
	body: string | null;
	recorded_at: string;
	sent_at: string | null;
};

export const paragraphBreak = '\n\n';

export function parseConfirmationRow(row: ConfirmationRow): ServiceEndConfirmation {
	return {
		id: row.id,
		organisationId: row.organisation_id,
		endsOn: row.ends_on,
		state: row.state,
		heldReason: row.held_reason,
		dates: datesOf(row),
		recipient: row.recipient_contact_id === null ? null : { contactId: row.recipient_contact_id, name: row.recipient_name ?? '', email: row.recipient_email ?? '' },
		email: row.subject === null || row.body === null ? null : { subject: row.subject, paragraphs: row.body.split(paragraphBreak) },
		recordedAt: row.recorded_at,
		sentAt: row.sent_at
	};
}

function datesOf(row: ConfirmationRow): ServiceEndDates | null {
	if (row.notice_on === null || row.last_invoice_on === null || row.export_until === null) return null;
	if (row.final_export_by === null || row.deletion_on === null || row.accounts_close_on === null) return null;
	return {
		endsOn: row.ends_on,
		noticeOn: row.notice_on,
		lastInvoiceOn: row.last_invoice_on,
		exportUntil: row.export_until,
		finalExportBy: row.final_export_by,
		deletionOn: row.deletion_on,
		accountsCloseOn: row.accounts_close_on,
		deletionDaysAfterExport: row.deletion_days_after_export ?? 0
	};
}
