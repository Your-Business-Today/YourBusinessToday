import type { BillDetails } from '$lib/data/books/suppliers/supplierRegister';
import type { BillStanding } from './billStanding';

/** One unpaid bill as the Payables list shows it: from whom, for what, how much, when it falls due and where it stands. */
export type Payable = BillDetails & {
	expenseId: string;
	expenseDate: string;
	supplier: string;
	description: string;
	amount: number;
	isOverdue: boolean;
	standing: BillStanding;
};

/** A bill is overdue once its due day has passed on the UK calendar; one with no due day never is. */
export function isOverdueOn(dueOn: string | null, today: string): boolean {
	if (dueOn === null) return false;
	return dueOn < today;
}

const lastOfAll = '9999-12-31';

/** The day a bill is listed by: its due day, or after every dated bill when it has none, by when it came in. */
const listingDayOf = (payable: Payable) => `${payable.dueOn ?? lastOfAll}${payable.expenseDate}`;

/** The soonest due first, the bills with no due day last. */
export function inDueOrder(payables: Payable[]): Payable[] {
	return [...payables].sort((first, second) => listingDayOf(first).localeCompare(listingDayOf(second)));
}
