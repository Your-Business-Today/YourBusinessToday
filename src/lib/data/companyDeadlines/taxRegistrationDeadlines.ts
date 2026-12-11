import { cisDeadlines, payeDeadlines } from './payrollDeadlines';
import { deadlineWindowFrom } from './deadlineWindow';
import { vatDeadlines } from './vatDeadlines';
import type { CompanyDeadline } from './companyDeadline';
import type { TaxRegistrations } from './taxRegistrations';

/** The VAT, PAYE and CIS deadlines that follow from what the company is registered for, over the next six months. */
export function taxRegistrationDeadlines(registrations: TaxRegistrations, today: string): CompanyDeadline[] {
	const window = deadlineWindowFrom(today);
	return [
		...vatDeadlines(registrations.vatPeriods, window),
		...payeDeadlines(registrations.payePayments, window),
		...cisDeadlines(registrations.isCisContractor, window)
	];
}
