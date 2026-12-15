import type { KeptRow } from '../financials/financialsExport';
import { numberOf } from '../labour/labourFigures';
import type { ArchivedWorkOrder } from './workOrderRecords';

const ukZone = 'Europe/London';
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: ukZone });
const momentFormat = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: ukZone });
const defaultPaymentTermsDays = 30;
const emailNameSeparators = /[._+-]/;
const hasLetters = /\p{L}/u;
const companyName = 'Jewel Bespoke Build';

/** A kept date as the portal printed it, dd/mm/yyyy in UK time; blank when none was kept. */
export function ukDateOf(kept: string | undefined): string {
	return formatted(kept, dayFormat);
}

/** A kept moment as dd/mm/yyyy, hh:mm in UK time; blank when none was kept. */
export function ukMomentOf(kept: string | undefined): string {
	return formatted(kept, momentFormat);
}

function formatted(kept: string | undefined, format: Intl.DateTimeFormat): string {
	if ((kept ?? '') === '') return '';
	const moment = new Date(kept as string);
	return Number.isNaN(moment.getTime()) ? (kept as string) : format.format(moment);
}

/** The kept address lines that hold something, in the order the sheet printed them. */
export function addressLinesOf(fields: KeptRow, columns: string[]): string[] {
	return columns.map((column) => (fields[column] ?? '').trim()).filter((line) => line !== '');
}

/** The name a signature line printed: the name kept, else the email's name part in words, else the company. */
export function signatureNameOf(name: string | undefined, email: string | undefined): string {
	const kept = (name ?? '').trim();
	if (kept !== '') return kept;
	const localPart = (email ?? '').split('@')[0];
	const words = localPart.split(emailNameSeparators).filter((word) => hasLetters.test(word));
	if (words.length === 0) return companyName;
	return words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

/** The programme lines the scope box printed, none when the order kept no programme. */
export function programmeLinesOf(order: ArchivedWorkOrder): string[] {
	const { fields } = order;
	const start = ukDateOf(fields.ProgrammeStart);
	const completion = ukDateOf(fields.ScheduledCompletion);
	const notes = (fields.ProgrammeNotes ?? '').trim();
	return [start === '' ? '' : `Start Date — ${start}`, completion === '' ? '' : `Completion Date — ${completion}`, notes].filter((line) => line !== '');
}

/** The days the supplier's invoices are paid in, thirty where the directory kept none. */
export function paymentTermsDaysOf(supplier: KeptRow | undefined): number {
	const kept = numberOf(supplier?.PaymentTermsDays);
	return kept > 0 ? kept : defaultPaymentTermsDays;
}

/** The deposit sentence, blank when the order carries none. */
export function depositSentenceOf(order: ArchivedWorkOrder, isRequired: boolean): string {
	if (!isRequired) return '';
	return `A deposit of ${order.depositPercent}% of the order value is required on this order.`;
}
