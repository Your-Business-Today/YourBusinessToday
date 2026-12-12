import { dayOfMonth, monthCountOf, monthNumberOf, type MonthCount } from '../../companyDeadlines/monthDays';
import { quarterlyPaye, type PayePayments } from '../../companyDeadlines/taxRegistrations';

const taxMonthEndDay = 5;
const payeDueDay = 22;
const pensionDueDay = 22;
const monthsInAQuarter = 3;

const dayDigits = { start: 8, end: 10 } as const;

const dayNumberOf = (isoDate: string) => Number(isoDate.slice(dayDigits.start, dayDigits.end));

/** The month whose 5th ends the tax month the day falls in. */
function taxMonthEndingOf(payDay: string): MonthCount {
	const month = monthCountOf(payDay);
	const isAfterTheFifth = dayNumberOf(payDay) > taxMonthEndDay;
	return isAfterTheFifth ? month + 1 : month;
}

/** The day HMRC is paid what pay on that day owes: the 22nd after its tax month ends, or after its tax quarter ends. */
export function hmrcDueOn(payDay: string, payePayments: PayePayments): string {
	const month = taxMonthEndingOf(payDay);
	const isQuarterly = payePayments === quarterlyPaye;
	const monthsIntoQuarter = (monthNumberOf(month) - 1) % monthsInAQuarter;
	const monthsToQuarterEnd = (monthsInAQuarter - monthsIntoQuarter) % monthsInAQuarter;
	return dayOfMonth(isQuarterly ? month + monthsToQuarterEnd : month, payeDueDay);
}

/** The day the pension scheme is paid what pay on that day owes: the 22nd of the month after it. */
export function pensionDueOn(payDay: string): string {
	return dayOfMonth(monthCountOf(payDay) + 1, pensionDueDay);
}
