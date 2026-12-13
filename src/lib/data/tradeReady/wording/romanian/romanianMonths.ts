const monthNames = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];

export function romanianDayAndMonth(isoDate: string): string {
	const [, month, day] = isoDate.split('-').map(Number);
	return `${day} ${monthNames[month - 1]}`;
}

export function romanianMonthAndYear(isoDate: string): string {
	const [year, month] = isoDate.split('-').map(Number);
	return `${monthNames[month - 1]} ${year}`;
}
