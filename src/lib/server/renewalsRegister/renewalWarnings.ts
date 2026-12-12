import { isWarnedOf, type DeadlineMark } from '$lib/data/companyDeadlines/deadlineMarks';
import { entriesDueSoon } from '$lib/data/renewalsRegister/renewalStanding';
import { renewalWarningTodo } from './renewalWarningTodo';
import type { DeadlineWarning } from '$lib/server/companyDeadlines/deadlineWarning';
import type { DatedOrganisation } from '$lib/server/companyDeadlines/refreshCompanyDates';
import type { RenewalEntry } from '$lib/data/renewalsRegister/renewalEntry';

/** What the register's warnings are worked from: the organisation's rows, the warnings already gone, and its managers. */
export type RenewalWarningGround = { organisation: DatedOrganisation; entries: RenewalEntry[]; marks: DeadlineMark[]; managers: string[]; today: string };

const renewalKeyPrefix = 'renewal:';

/** The key a row's warning is kept under on the deadline marks, beside the calendar's own. */
export function renewalDeadlineKey(entry: Pick<RenewalEntry, 'id'>): string {
	return `${renewalKeyPrefix}${entry.id}`;
}

/** A warning to each row's owner, or its managers when the owner has left, for every row due soon not yet warned of at this expiry. */
export function renewalWarnings(ground: RenewalWarningGround): DeadlineWarning[] {
	const { organisation, entries, marks, managers, today } = ground;
	const toWarn = entriesDueSoon(entries, today).filter((entry) => !isWarnedOf(marks, markOf(entry)));
	return toWarn.map((entry) => ({
		mark: markOf(entry),
		todo: renewalWarningTodo(organisation, entry),
		ownerAccountIds: entry.ownerAccountId === null ? managers : [entry.ownerAccountId]
	}));
}

function markOf(entry: RenewalEntry) {
	return { deadlineKey: renewalDeadlineKey(entry), dueOn: entry.expiresOn };
}
