import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { formatUkDateTime } from '$lib/data/britishDate';
import { deadlineOrigins, type CompanyDeadline } from '$lib/data/companyDeadlines/companyDeadline';
import { payePaymentLabels, vatPeriodLabels, type TaxRegistrations } from '$lib/data/companyDeadlines/taxRegistrations';

export const deadlinesTitle = 'Deadlines';
export const deadlinesPanelTitle = 'Filing and payment deadlines';
export const registrationsPanelTitle = 'What the company is registered for';
export const readAgainLabel = 'Read again from Companies House';
export const readingLabel = 'Reading…';
export const readAgainDone = 'Read again from Companies House.';
export const noDeadlinesMessage = 'No deadlines yet: Companies House holds no dates for this company, and it is registered for no VAT, PAYE or CIS.';
export const dueSoonPanelTitle = 'Due in the next 14 days';
export const markDoneLabel = 'Mark done';
export const markedDone = 'Marked done: it will not be warned of again.';
export const registrationsSaved = 'Saved what the company is registered for.';

export function deadlinesIntroduction(organisationName: string): string {
	return `Every filing and payment deadline for ${organisationName}, read from Companies House each day and worked from its year end. Your Business Today shows the dates; it files and pays nothing.`;
}

export function readAtWords(readAt: string | null): string {
	if (readAt === null) return 'Not read from Companies House yet.';
	return `Read from Companies House ${formatUkDateTime(readAt)}.`;
}

const standingWords = {
	done: 'Done',
	overdue: 'Overdue',
	[deadlineOrigins.companiesHouse]: 'Companies House',
	[deadlineOrigins.workedOut]: 'Worked from year end'
};

export function standingOf(deadline: CompanyDeadline): string {
	if (deadline.isDone) return standingWords.done;
	if (deadline.isOverdue) return standingWords.overdue;
	return standingWords[deadline.origin];
}

export function ruleCheckedWords(deadline: CompanyDeadline): string {
	return `Checked ${dayInWords(deadline.ruleCheckedOn)}`;
}

export function registrationsSentence(registrations: TaxRegistrations): string {
	const cis = registrations.isCisContractor ? 'a CIS contractor' : 'not a CIS contractor';
	return `Registered for: VAT, ${vatPeriodLabels[registrations.vatPeriods]}; PAYE, ${payePaymentLabels[registrations.payePayments]}; ${cis}.`;
}
