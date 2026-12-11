import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { deadlineOrigins, type CompanyDeadline } from './companyDeadline';
import { citing, statutoryDateSources } from './statutoryDateSources';
import type { CompanyStatutoryDates } from './companyStatutoryDates';

/** The accounts and the confirmation statement, as Companies House holds them for the company. */
export function companiesHouseDeadlines(dates: CompanyStatutoryDates): CompanyDeadline[] {
	return [accountsDeadline(dates), confirmationDeadline(dates)].filter((deadline) => deadline !== null);
}

function accountsDeadline(dates: CompanyStatutoryDates): CompanyDeadline | null {
	if (dates.accountsNextDueOn === null) return null;
	return {
		key: 'annual_accounts',
		title: 'Annual accounts to Companies House',
		dueOn: dates.accountsNextDueOn,
		detail: periodWords('The accounts made up to', dates.accountsNextMadeUpTo),
		isOverdue: dates.isAccountsOverdue,
		isDone: false,
		origin: deadlineOrigins.companiesHouse,
		...citing(statutoryDateSources.annualAccounts)
	};
}

function confirmationDeadline(dates: CompanyStatutoryDates): CompanyDeadline | null {
	if (dates.confirmationNextDueOn === null) return null;
	return {
		key: 'confirmation_statement',
		title: 'Confirmation statement to Companies House',
		dueOn: dates.confirmationNextDueOn,
		detail: periodWords('The statement made up to', dates.confirmationNextMadeUpTo),
		isOverdue: dates.isConfirmationOverdue,
		isDone: false,
		origin: deadlineOrigins.companiesHouse,
		...citing(statutoryDateSources.confirmationStatement)
	};
}

function periodWords(opening: string, madeUpTo: string | null): string {
	if (madeUpTo === null) return 'As Companies House holds it.';
	return `${opening} ${dayInWords(madeUpTo)}, as Companies House holds it.`;
}
