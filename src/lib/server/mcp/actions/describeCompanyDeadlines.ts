import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { noDeadlinesMessage, readAtWords, registrationsSentence, standingOf } from '$lib/components/deadlines/companyDeadlinesWords';
import type { CompanyDeadline } from '$lib/data/companyDeadlines/companyDeadline';
import type { CompanyDeadlinesView } from '$lib/data/companyDeadlines/companyDeadlinesView';

const calendarOnly = 'Your Business Today shows these dates; it files and pays nothing.';

/** The deadlines as the connector answers them: soonest first, each with where its date comes from and the rule behind it. */
export function describeCompanyDeadlines(organisationName: string, view: CompanyDeadlinesView): string {
	const heading = `${organisationName}'s filing and payment deadlines, soonest first. ${readAtWords(view.readAt)}`;
	const notice = view.notice === '' ? [] : [`Not read: ${view.notice}`];
	const { deadlines, registrations } = view;
	const lines = deadlines.length === 0 ? [noDeadlinesMessage] : deadlines.map(deadlineLine);
	return [heading, registrationsSentence(registrations), ...notice, ...lines, calendarOnly].join('\n');
}

function deadlineLine(deadline: CompanyDeadline): string {
	const source = `${deadline.sourceUrl}, checked ${dayInWords(deadline.ruleCheckedOn)}`;
	const marking = `deadlineKey ${deadline.key}, dueOn ${deadline.dueOn}`;
	return `- ${dayInWords(deadline.dueOn)}: ${deadline.title} (${standingOf(deadline)}). ${deadline.detail} Rule: ${source}. To mark it done: ${marking}.`;
}
