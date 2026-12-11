import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '$lib/data/books/money';
import type { Chase, RegisteredChase } from './chase';
import { chaseMethodLabels } from './chaseRules';
import type { CustomerDueToChase, InvoiceChaseStanding } from './chaseStanding';

const dayOr = (day: string | null, none: string) => (day === null ? none : formatBritishDate(day));

function promiseWords(chase: Chase): string {
	const { promisedAmount, promisedOn } = chase;
	if (promisedAmount === null && promisedOn === null) return 'no promise';
	const amount = promisedAmount === null ? 'payment' : formatPoundsAndPence(promisedAmount);
	return `promised ${amount}${promisedOn === null ? '' : ` by ${formatBritishDate(promisedOn)}`}`;
}

/** One chase as the connector words it: the day, how, by whom, what was said and promised, the next day and the invoices. */
export function chaseWords(chase: Chase): string {
	const said = chase.note === '' ? '' : `: "${chase.note}"`;
	const next = `chase again ${dayOr(chase.nextChaseOn, 'not set')}`;
	const covers = `covers ${chase.invoiceNumbers.join(', ')}`;
	return `- ${formatBritishDate(chase.chasedOn)}, ${chaseMethodLabels[chase.method]} by ${chase.chasedByName || 'someone'}${said} · ${promiseWords(chase)} · ${next} · ${covers}`;
}

const registeredWords = (chase: RegisteredChase) => `${chaseWords(chase)} · ${chase.customerName}`;

const dueWords = (customer: CustomerDueToChase) =>
	`- ${customer.customerName}: ${formatPoundsAndPence(customer.owed)} on ${customer.invoices.map((invoice) => invoice.printedNumber).join(', ')} [customerId ${customer.customerId}]`;

/** Who is due to chase today and every chase on the register, latest first, as the connector answers it. */
export function describeChaseRegister(organisationName: string, due: CustomerDueToChase[], chases: RegisteredChase[]): string {
	const dueLines = due.length === 0 ? ['Nobody is due to chase today.'] : [`Due to chase today (${due.length}):`, ...due.map(dueWords)];
	const chaseLines = chases.length === 0 ? [`No chase of ${organisationName}'s customers is on the register yet.`] : ['The register, latest first:', ...chases.map(registeredWords)];
	return [...dueLines, ...chaseLines].join('\n');
}

function standingWords(standing: InvoiceChaseStanding): string {
	const { hold } = standing;
	const held = hold === null ? '' : ` · HELD off chase: ${hold.reason}`;
	const due = standing.isDueToChase ? ' · due to chase' : '';
	const chased = `last chased ${dayOr(standing.lastChasedOn, 'never')}, chase again ${dayOr(standing.nextChaseOn, 'not set')}`;
	return `- ${standing.printedNumber}, due ${formatBritishDate(standing.dueDate)}: ${formatPoundsAndPence(standing.owed)} · ${chased}${due}${held} [invoiceId ${standing.invoiceId}]`;
}

/** One customer's unpaid invoices with where each one's chasing stands, then every chase of them, latest first. */
export function describeCustomerChases(customerName: string, standings: InvoiceChaseStanding[], chases: Chase[]): string {
	const owing = standings.length === 0 ? [`${customerName} owes nothing.`] : [`${customerName}'s unpaid invoices:`, ...standings.map(standingWords)];
	const chased = chases.length === 0 ? [`${customerName} has not been chased yet.`] : ['Chases, latest first:', ...chases.map(chaseWords)];
	return [...owing, ...chased].join('\n');
}
