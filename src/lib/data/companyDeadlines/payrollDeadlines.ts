import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { deadlineOrigins, type CompanyDeadline } from './companyDeadline';
import { isInWindow, type DeadlineWindow } from './deadlineWindow';
import { dayOfMonth, monthNumberOf, monthsBetween, type MonthCount } from './monthDays';
import { citing, statutoryDateSources, type StatutoryDateSource } from './statutoryDateSources';
import { noPayroll, quarterlyPaye, type PayePayments } from './taxRegistrations';

const payeDueDay = 22;
const cisDueDay = 19;
const taxMonthEndDay = 5;
const quarterlyPaymentMonths = [1, 4, 7, 10];

type MonthlyDeadline = { key: string; title: string; dueDay: number; source: StatutoryDateSource; detailOf: (taxPeriodEndsOn: string) => string };

const payeMonthly: MonthlyDeadline = {
	key: 'paye_payment',
	title: 'PAYE and National Insurance to pay',
	dueDay: payeDueDay,
	source: statutoryDateSources.payePayment,
	detailOf: (endsOn) => `For the tax month ending ${dayInWords(endsOn)}. A cheque by post must reach HMRC by the 19th.`
};

const payeQuarterly: MonthlyDeadline = {
	...payeMonthly,
	detailOf: (endsOn) => `For the tax quarter ending ${dayInWords(endsOn)}.`
};

const cisReturn: MonthlyDeadline = {
	key: 'cis_return',
	title: 'CIS monthly return to HMRC',
	dueDay: cisDueDay,
	source: statutoryDateSources.cisReturn,
	detailOf: (endsOn) => `For the tax month ending ${dayInWords(endsOn)}. The deductions are paid with PAYE by the 22nd.`
};

/** The PAYE payments the company's payroll owes HMRC in the window, monthly or quarterly. */
export function payeDeadlines(payePayments: PayePayments, window: DeadlineWindow): CompanyDeadline[] {
	if (payePayments === noPayroll) return [];
	const months = monthsBetween(window.firstMonth, window.lastMonth);
	const isQuarterly = payePayments === quarterlyPaye;
	const dueMonths = isQuarterly ? months.filter((month) => quarterlyPaymentMonths.includes(monthNumberOf(month))) : months;
	return deadlinesIn(isQuarterly ? payeQuarterly : payeMonthly, dueMonths, window);
}

/** The CIS monthly returns a contractor files in the window. */
export function cisDeadlines(isCisContractor: boolean, window: DeadlineWindow): CompanyDeadline[] {
	if (!isCisContractor) return [];
	return deadlinesIn(cisReturn, monthsBetween(window.firstMonth, window.lastMonth), window);
}

function deadlinesIn(kind: MonthlyDeadline, months: MonthCount[], window: DeadlineWindow): CompanyDeadline[] {
	return months.map((month) => deadlineIn(kind, month)).filter((deadline) => isInWindow(window, deadline.dueOn));
}

function deadlineIn(kind: MonthlyDeadline, month: MonthCount): CompanyDeadline {
	const dueOn = dayOfMonth(month, kind.dueDay);
	return {
		key: `${kind.key}_${dueOn}`,
		title: kind.title,
		dueOn,
		detail: kind.detailOf(dayOfMonth(month, taxMonthEndDay)),
		isOverdue: false,
		isDone: false,
		origin: deadlineOrigins.workedOut,
		...citing(kind.source)
	};
}
