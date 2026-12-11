import { companiesHouseDeadlines } from './companiesHouseDeadlines';
import { corporationTaxDeadlines } from './corporationTaxDeadlines';
import type { CompanyDeadline } from './companyDeadline';
import type { CompanyStatutoryDates } from './companyStatutoryDates';

/** Every filing and payment deadline the company's dates give, soonest first. */
export function companyDeadlines(dates: CompanyStatutoryDates, today: string): CompanyDeadline[] {
	const deadlines = [...companiesHouseDeadlines(dates), ...corporationTaxDeadlines(dates, today)];
	return deadlines.sort((earlier, later) => earlier.dueOn.localeCompare(later.dueOn));
}
