import type { InvoiceLineInput } from '$lib/data/books/invoiceLineRules';
import { validateMinutes } from './receptionistMinutes';

/** A billing schedule's line as given: an invoice line, and whether its quantity is the receptionist minutes each invoice buys. */
export type ScheduleLineInput = InvoiceLineInput & { buysReceptionistMinutes: boolean };

const mostMinutesLines = 1;

function flagOf(candidate: unknown): unknown {
	const isObject = typeof candidate === 'object' && candidate !== null;
	return isObject ? ((candidate as Record<string, unknown>).buysReceptionistMinutes ?? false) : false;
}

function minutesLineRefusal(line: InvoiceLineInput, lineNumber: number): string | null {
	const name = `Line ${lineNumber}`;
	const minutes = validateMinutes(`${name} quantity, the minutes each invoice buys,`, line.quantity);
	if (typeof minutes === 'string') return minutes;
	if (line.unitPrice < 0) return `${name} unitPrice is the price of one minute, so it is not below zero; ${line.unitPrice} was given.`;
	return null;
}

/**
 * The schedule's lines with which of them buys receptionist minutes, or the first reason that cannot be kept: the flag
 * is true or false, one line at most buys minutes, its quantity is a whole number of minutes and its price is per minute.
 */
export function withMinutesLine(givenLines: unknown, lines: InvoiceLineInput[]): ScheduleLineInput[] | string {
	const flags = lines.map((_line, index) => flagOf((givenLines as unknown[])[index]));
	const unreadable = flags.findIndex((flag) => typeof flag !== 'boolean');
	if (unreadable >= 0) return `Line ${unreadable + 1} buysReceptionistMinutes is true or false.`;
	const minutesLines = lines.flatMap((line, index) => (flags[index] === true ? [{ line, lineNumber: index + 1 }] : []));
	if (minutesLines.length > mostMinutesLines) return 'One line at most buys receptionist minutes; put every minute each invoice buys on that line.';
	const refusal = minutesLines.map(({ line, lineNumber }) => minutesLineRefusal(line, lineNumber)).find((found) => found !== null);
	if (refusal !== undefined) return refusal;
	return lines.map((line, index) => ({ ...line, buysReceptionistMinutes: flags[index] === true }));
}
