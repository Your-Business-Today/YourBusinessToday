import { monthName } from '$lib/data/books/monthName';

/** A day as the confirmation writes it: 31 December 2026. */
export function dayInWords(isoDate: string): string {
	const [year, month, day] = isoDate.split('-').map(Number);
	return `${day} ${monthName(month)} ${year}`;
}
