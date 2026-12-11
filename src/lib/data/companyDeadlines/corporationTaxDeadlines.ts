import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { corporationTaxDatesFor, type CorporationTaxDates } from './corporationTaxDates';
import { deadlineOrigins, type CompanyDeadline } from './companyDeadline';
import { citing, statutoryDateSources } from './statutoryDateSources';
import type { CompanyStatutoryDates } from './companyStatutoryDates';

const caveat =
	'Worked from the year end Companies House holds. A company with taxable profits over £1.5 million pays in instalments instead, and a period of account longer than 12 months is two accounting periods.';

/** The Corporation Tax payment and return of the last year end and the next, those not yet past. */
export function corporationTaxDeadlines(dates: CompanyStatutoryDates, today: string): CompanyDeadline[] {
	const periodEnds = [...new Set([dates.lastAccountsMadeUpTo, dates.accountsNextMadeUpTo])].filter((day) => day !== null);
	const deadlines = periodEnds.map(corporationTaxDatesFor).flatMap(deadlinesOfPeriod);
	return deadlines.filter((deadline) => deadline.dueOn >= today);
}

function deadlinesOfPeriod(period: CorporationTaxDates): CompanyDeadline[] {
	const periodWords = `For the accounting period ending ${dayInWords(period.periodEndsOn)}. ${caveat}`;
	const payment = {
		key: `corporation_tax_payment_${period.periodEndsOn}`,
		title: 'Corporation Tax to pay',
		dueOn: period.paymentDueOn,
		...citing(statutoryDateSources.corporationTaxPayment)
	};
	const taxReturn = {
		key: `company_tax_return_${period.periodEndsOn}`,
		title: 'Company Tax Return to HMRC',
		dueOn: period.returnDueOn,
		...citing(statutoryDateSources.companyTaxReturn)
	};
	const workedOut = { detail: periodWords, isOverdue: false, isDone: false, origin: deadlineOrigins.workedOut };
	return [
		{ ...payment, ...workedOut },
		{ ...taxReturn, ...workedOut }
	];
}
