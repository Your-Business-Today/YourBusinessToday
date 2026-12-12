import type { EntryRecord, EntryRecordKind } from '../cashflow/weeks/weekEntry';
import { booksInvoicePathOf, booksInvoicesPathOf, booksPathOf } from './booksPaths';

const cashflowSegment = 'cashflow';
const weeksSegment = 'weeks';
const payablesSegment = 'payables';
const loansSegment = 'loans';
const costCentreParameter = 'costCentre';
const leavingOutProposedParameter = 'proposed';
const leftOut = 'out';

/** The Cashflow tab, where the forecast items and the weekly grid are kept. */
export function booksCashflowPathOf(organisationId: string): string {
	return `${booksPathOf(organisationId)}/${cashflowSegment}`;
}

/** The cost centre the address asks the grid to show alone, by id, or empty for the whole company. */
export function costCentreIn(searchParams: URLSearchParams): string {
	return searchParams.get(costCentreParameter) ?? '';
}

/** Whether the address asks for proposed money to be left out of the counting. */
export function isLeavingOutProposedIn(searchParams: URLSearchParams): boolean {
	return searchParams.get(leavingOutProposedParameter) === leftOut;
}

/** One week of the grid opened, keeping the cost centre and whether proposed money is left out. */
export function cashflowWeekPathOf(organisationId: string, weekOf: string, searchParams: URLSearchParams): string {
	const query = searchParams.toString();
	const path = `${booksCashflowPathOf(organisationId)}/${weeksSegment}/${weekOf}`;
	return query === '' ? path : `${path}?${query}`;
}

const recordPaths: Record<EntryRecordKind, (organisationId: string, recordId: string) => string> = {
	invoice: booksInvoicePathOf,
	bill: (organisationId) => `${booksPathOf(organisationId)}/${payablesSegment}`,
	item: booksCashflowPathOf,
	schedule: booksInvoicesPathOf,
	loan: (organisationId) => `${booksPathOf(organisationId)}/${loansSegment}`,
	pay_period: (organisationId, payPeriodId) => `/organisations/${organisationId}/staff/pay/${payPeriodId}`
};

/** The page that holds the record behind a figure. */
export function entryRecordPathOf(organisationId: string, record: EntryRecord): string {
	const pathOf = recordPaths[record.kind];
	return pathOf(organisationId, record.id);
}
