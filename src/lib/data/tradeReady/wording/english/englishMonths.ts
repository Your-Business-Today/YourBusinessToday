const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function englishDayAndMonth(isoDate: string): string {
	const [, month, day] = isoDate.split('-').map(Number);
	return `${day} ${monthNames[month - 1]}`;
}

export function englishMonthAndYear(isoDate: string): string {
	const [year, month] = isoDate.split('-').map(Number);
	return `${monthNames[month - 1]} ${year}`;
}
