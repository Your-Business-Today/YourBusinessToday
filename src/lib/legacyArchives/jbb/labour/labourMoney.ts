const pounds = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** A kept amount as the portal wrote it to two places, "18.50"; '—' where none was kept. */
export function twoPlacesOf(kept: string): string {
	if (kept.trim() === '') return '—';
	const amount = Number(kept);
	if (Number.isNaN(amount)) return kept;
	return pounds.format(amount);
}

/** A kept number of hours as the portal wrote it, without trailing places: "8", "7.5". */
export function hoursOf(kept: string): string {
	const hours = Number(kept);
	if (kept.trim() === '' || Number.isNaN(hours)) return kept;
	return String(hours);
}
