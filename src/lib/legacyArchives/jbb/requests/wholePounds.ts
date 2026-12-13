const wholePoundsFormat = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });

/** A sum as the portal's registers showed it, in whole pounds; a dash where none was kept. */
export function inWholePounds(amount: string): string {
	if (amount === '') return '—';
	return wholePoundsFormat.format(Number(amount));
}
