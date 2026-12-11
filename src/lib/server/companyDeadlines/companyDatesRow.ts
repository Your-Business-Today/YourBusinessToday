import type { CompanyDatesReading, CompanyStatutoryDates } from '$lib/data/companyDeadlines/companyStatutoryDates';

export const companyDatesTable = 'company_statutory_dates';

type Row = Record<string, unknown>;

function dayOrNull(value: unknown): string | null {
	return value === null || value === undefined ? null : String(value);
}

export function readingOfRow(row: Row): CompanyDatesReading {
	const dates: CompanyStatutoryDates = {
		companyNumber: String(row.company_number ?? ''),
		accountsNextDueOn: dayOrNull(row.accounts_next_due_on),
		accountsNextMadeUpTo: dayOrNull(row.accounts_next_made_up_to),
		lastAccountsMadeUpTo: dayOrNull(row.last_accounts_made_up_to),
		isAccountsOverdue: Boolean(row.is_accounts_overdue),
		confirmationNextDueOn: dayOrNull(row.confirmation_next_due_on),
		confirmationNextMadeUpTo: dayOrNull(row.confirmation_next_made_up_to),
		isConfirmationOverdue: Boolean(row.is_confirmation_overdue)
	};
	return { dates, readAt: String(row.read_at ?? ''), readRefusal: String(row.read_refusal ?? '') };
}

export function rowOfDates(organisationId: string, dates: CompanyStatutoryDates, readAt: string): Row {
	return {
		organisation_id: organisationId,
		company_number: dates.companyNumber,
		accounts_next_due_on: dates.accountsNextDueOn,
		accounts_next_made_up_to: dates.accountsNextMadeUpTo,
		last_accounts_made_up_to: dates.lastAccountsMadeUpTo,
		is_accounts_overdue: dates.isAccountsOverdue,
		confirmation_next_due_on: dates.confirmationNextDueOn,
		confirmation_next_made_up_to: dates.confirmationNextMadeUpTo,
		is_confirmation_overdue: dates.isConfirmationOverdue,
		read_at: readAt,
		read_refusal: ''
	};
}
