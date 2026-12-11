import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { deadlineOrigins, type CompanyDeadline } from './companyDeadline';
import { isInWindow, type DeadlineWindow } from './deadlineWindow';
import { dayOfMonth, lastDayOfMonth, monthNumberOf, monthsBetween, type MonthCount } from './monthDays';
import { citing, statutoryDateSources } from './statutoryDateSources';
import { notRegisteredForVat, type VatPeriods } from './taxRegistrations';

const dueDayOfMonth = 7;
const monthsAfterPeriodEnd = 1;
const monthsInAQuarter = 3;
const monthsLookedBack = monthsInAQuarter;

const firstQuarterEndMonth: Record<VatPeriods, number | null> = {
	none: null,
	monthly: null,
	quarters_ending_march: 3,
	quarters_ending_april: 4,
	quarters_ending_may: 5
};

/** The VAT return and payment of each period whose deadline falls in the window: one calendar month and 7 days after the period ends. */
export function vatDeadlines(vatPeriods: VatPeriods, window: DeadlineWindow): CompanyDeadline[] {
	if (vatPeriods === notRegisteredForVat) return [];
	const periodEnds = monthsBetween(window.firstMonth - monthsLookedBack, window.lastMonth).filter((month) => endsAPeriod(vatPeriods, month));
	return periodEnds.map(deadlineOfPeriod).filter((deadline) => isInWindow(window, deadline.dueOn));
}

function endsAPeriod(vatPeriods: VatPeriods, month: MonthCount): boolean {
	const quarterEndMonth = firstQuarterEndMonth[vatPeriods];
	if (quarterEndMonth === null) return true;
	const monthsPastQuarterEnd = monthNumberOf(month) - quarterEndMonth;
	return ((monthsPastQuarterEnd % monthsInAQuarter) + monthsInAQuarter) % monthsInAQuarter === 0;
}

function deadlineOfPeriod(periodEndMonth: MonthCount): CompanyDeadline {
	const periodEndsOn = lastDayOfMonth(periodEndMonth);
	return {
		key: `vat_return_${periodEndsOn}`,
		title: 'VAT return and payment to HMRC',
		dueOn: dayOfMonth(periodEndMonth + monthsAfterPeriodEnd + 1, dueDayOfMonth),
		detail: `For the VAT period ending ${dayInWords(periodEndsOn)}. The payment must reach HMRC by the same day, even on a weekend or bank holiday.`,
		isOverdue: false,
		isDone: false,
		origin: deadlineOrigins.workedOut,
		...citing(statutoryDateSources.vatReturn)
	};
}
