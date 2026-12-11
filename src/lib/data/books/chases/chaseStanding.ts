import type { AgeBand } from '$lib/data/books/agedDebts/ageBands';
import type { CustomerDebts, DebtInvoice } from '$lib/data/books/agedDebts/agedDebts';
import { sumMoney } from '$lib/data/books/money';
import type { Chase, ChaseHold } from './chase';

/** One unpaid invoice with where its chasing stands: when it was last chased, the day to chase again, any hold, and whether it is due. */
export type InvoiceChaseStanding = DebtInvoice & { lastChasedOn: string | null; nextChaseOn: string | null; hold: ChaseHold | null; isDueToChase: boolean };

const notYetDue: AgeBand = 'notDue';

const latestFirst = (first: Chase, second: Chase) => second.chasedOn.localeCompare(first.chasedOn) || second.recordedAt.localeCompare(first.recordedAt);

/** The latest chase that covers an invoice, or null when it has never been chased. */
export function latestChaseOf(invoiceId: string, chases: Chase[]): Chase | null {
	const covering = chases.filter((chase) => chase.invoiceIds.includes(invoiceId));
	return covering.sort(latestFirst)[0] ?? null;
}

/** Whether an invoice wants chasing today: late, not held, and never chased or its day to chase again has come or was never set. */
function isDue(invoice: DebtInvoice, latest: Chase | null, hold: ChaseHold | null, today: string): boolean {
	const isLate = invoice.band !== notYetDue;
	if (!isLate || hold !== null) return false;
	if (latest === null) return true;
	const { nextChaseOn } = latest;
	return nextChaseOn === null || nextChaseOn <= today;
}

function standingOf(invoice: DebtInvoice, chases: Chase[], holds: ChaseHold[], today: string): InvoiceChaseStanding {
	const latest = latestChaseOf(invoice.invoiceId, chases);
	const hold = holds.find((held) => held.invoiceId === invoice.invoiceId) ?? null;
	const lastChasedOn = latest === null ? null : latest.chasedOn;
	const nextChaseOn = latest === null ? null : latest.nextChaseOn;
	return { ...invoice, lastChasedOn, nextChaseOn, hold, isDueToChase: isDue(invoice, latest, hold, today) };
}

/** Each of a customer's unpaid invoices with where its chasing stands on the day given. */
export function chaseStandingsOf(debts: CustomerDebts, chases: Chase[], holds: ChaseHold[], today: string): InvoiceChaseStanding[] {
	return debts.invoices.map((invoice) => standingOf(invoice, chases, holds, today));
}

/** A customer with invoices due to chase, how much they come to and the oldest due day among them. */
export type CustomerDueToChase = { customerId: string; customerName: string; invoices: InvoiceChaseStanding[]; owed: number; oldestDueDate: string };

function dueOf(debts: CustomerDebts, chases: Chase[], holds: ChaseHold[], today: string): CustomerDueToChase {
	const invoices = chaseStandingsOf(debts, chases, holds, today).filter((standing) => standing.isDueToChase);
	const owed = sumMoney(invoices.map((invoice) => invoice.owed));
	const [oldest] = invoices;
	return { customerId: debts.customerId, customerName: debts.customerName, invoices, owed, oldestDueDate: oldest === undefined ? '' : oldest.dueDate };
}

/** Every customer with at least one invoice due to chase on the day given, the most owed first. */
export function customersDueToChase(customers: CustomerDebts[], chases: Chase[], holds: ChaseHold[], today: string): CustomerDueToChase[] {
	const due = customers.map((debts) => dueOf(debts, chases, holds, today)).filter(({ invoices }) => invoices.length > 0);
	return due.sort((first, second) => second.owed - first.owed);
}
