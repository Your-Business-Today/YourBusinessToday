import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { kindWords, registerKeepingRule, whoseWords } from '$lib/components/deadlines/renewalsRegisterWords';
import type { DatedOrganisation } from '$lib/server/companyDeadlines/refreshCompanyDates';
import type { RenewalEntry } from '$lib/data/renewalsRegister/renewalEntry';
import type { WarningTodo } from '$lib/server/companyDeadlines/deadlineWarning';

/** The to-do a row's warning puts on its owner: what expires, whose it is, by when, and where to renew it. */
export function renewalWarningTodo(organisation: DatedOrganisation, entry: RenewalEntry): WarningTodo {
	const page = `/organisations/${organisation.id}/deadlines/register/${entry.id}/renew`;
	return {
		title: `${organisation.name}: ${entry.title} (${kindWords(entry)}, ${whoseWords(entry)}) expires ${dayInWords(entry.expiresOn)}`,
		notes: `Renew it on ${page} once the new one is in place, with its new expiry and document, and the warnings stop. ${registerKeepingRule}`,
		dueDate: entry.expiresOn
	};
}
