import type { ChaseMethod } from './chaseRules';

/** A chase as given: which customer, the day, how, what was said, any promise and the day to chase again, and the invoices it covers. */
export type ChaseInput = {
	customerId: string;
	chasedOn: string;
	method: ChaseMethod;
	note: string;
	promisedAmount: number | null;
	promisedOn: string | null;
	nextChaseOn: string | null;
	invoiceIds: string[];
};

/** A chase as the register keeps it, with who chased, when it was recorded and the printed numbers of the invoices it covers. */
export type Chase = ChaseInput & { id: string; chasedByName: string; recordedAt: string; invoiceNumbers: string[] };

/** A chase as the whole register lists it, with the customer's name. */
export type RegisteredChase = Chase & { customerName: string };

/** An invoice held off chase: why, by whom and when. */
export type ChaseHold = { id: string; invoiceId: string; reason: string; heldByName: string; heldAt: string };
