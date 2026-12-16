import { formatBritishDate } from '$lib/data/britishDate';
import { numberOf } from '../labour/labourFigures';

const noValueMark = '—';
const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

/** A kept amount in pounds and pence, as the variation pages wrote it: "£13,392.00"; a dash where none was kept. */
export function keptPoundsOf(amount: string): string {
	if (amount.trim() === '') return noValueMark;
	return pounds.format(numberOf(amount));
}

/** A worked-out amount in pounds and pence: "£1,240.50". */
export function pencePoundsOf(amount: number): string {
	return pounds.format(amount);
}

/** A kept date as the portal's pages wrote it; a dash where none was kept. */
export function keptDateOf(isoDate: string): string {
	if (isoDate === '') return noValueMark;
	return formatBritishDate(isoDate);
}

/** A kept text as the portal showed it; a dash where none was written. */
export function keptTextOf(text: string | undefined): string {
	const kept = (text ?? '').trim();
	return kept === '' ? noValueMark : kept;
}
