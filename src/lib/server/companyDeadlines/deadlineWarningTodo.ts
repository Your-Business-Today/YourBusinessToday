import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import type { CompanyDeadline } from '$lib/data/companyDeadlines/companyDeadline';
import type { DatedOrganisation } from './refreshCompanyDates';

/** The to-do a deadline's warning puts on each of its owners: what is due, by when, where to mark it done, and the rule behind the date. */
export function deadlineWarningTodo(organisation: DatedOrganisation, deadline: CompanyDeadline) {
	const page = `/organisations/${organisation.id}/deadlines`;
	return {
		title: `${organisation.name}: ${deadline.title} by ${dayInWords(deadline.dueOn)}`,
		notes: `${deadline.detail}\n\nMark it done on ${page} once it is filed or paid, and the warnings stop. Your Business Today files and pays nothing.\n\nRule: ${deadline.sourceUrl}`,
		dueDate: deadline.dueOn
	};
}
