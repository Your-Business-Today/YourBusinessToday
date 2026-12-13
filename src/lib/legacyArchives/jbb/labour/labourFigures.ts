const wholePounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0, minimumFractionDigits: 0 });
const keptTrue = 'true';
const noDays = 0;
const hundredths = 100;

/** The standard day the portal costed a day rate on. */
export const standardDayHours = 8;

/** A sum of money as the labour pages wrote it, in whole pounds: "£1,480". */
export function wholePoundsOf(amount: number): string {
	return wholePounds.format(amount);
}

/** A count of days as the labour pages wrote it: "0", "1.5", "12.25". */
export function daysOf(days: number): string {
	if (days === noDays) return '0';
	return String(roundedToPence(days));
}

/** A difference of money, signed as the planner wrote it: "+£40", "−£120". */
export function signedPoundsOf(difference: number): string {
	if (difference >= noDays) return `+${wholePoundsOf(difference)}`;
	return `−${wholePoundsOf(-difference)}`;
}

/** An amount rounded to two places, as the portal rounded its costs. */
export function roundedToPence(amount: number): number {
	return Math.round(amount * hundredths) / hundredths;
}

/** Hours turned to days of the standard day, to two places. */
export function hoursToDays(hours: number): number {
	return roundedToPence(hours / standardDayHours);
}

/** A kept number, read as a number; nought where none was kept. */
export function numberOf(kept: string | undefined): number {
	const amount = Number(kept ?? '');
	if (Number.isNaN(amount)) return noDays;
	return amount;
}

/** Whether a kept flag reads true. */
export function isKeptTrue(kept: string | undefined): boolean {
	return kept === keptTrue;
}

/** The kept day of a kept moment, "2026-11-16". */
export function keptDayOf(kept: string | undefined): string {
	return (kept ?? '').slice(0, 10);
}
