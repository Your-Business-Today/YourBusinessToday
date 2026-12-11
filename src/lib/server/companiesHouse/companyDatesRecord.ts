import type { CompanyStatutoryDates } from '$lib/data/companyDeadlines/companyStatutoryDates';

type Answer = Record<string, unknown>;

function sectionOf(answer: Answer, key: string): Answer {
	return (answer[key] ?? {}) as Answer;
}

function dayOrNull(value: unknown): string | null {
	const text = String(value ?? '');
	return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : null;
}

/** The next accounts and confirmation statement a company's profile names, and the last year end it filed. */
export function parseCompanyDates(body: Answer): CompanyStatutoryDates {
	const accounts = sectionOf(body, 'accounts');
	const lastAccounts = sectionOf(accounts, 'last_accounts');
	const confirmation = sectionOf(body, 'confirmation_statement');
	return {
		companyNumber: String(body.company_number ?? ''),
		accountsNextDueOn: dayOrNull(accounts.next_due),
		accountsNextMadeUpTo: dayOrNull(accounts.next_made_up_to),
		lastAccountsMadeUpTo: dayOrNull(lastAccounts.made_up_to),
		isAccountsOverdue: Boolean(accounts.overdue),
		confirmationNextDueOn: dayOrNull(confirmation.next_due),
		confirmationNextMadeUpTo: dayOrNull(confirmation.next_made_up_to),
		isConfirmationOverdue: Boolean(confirmation.overdue)
	};
}
