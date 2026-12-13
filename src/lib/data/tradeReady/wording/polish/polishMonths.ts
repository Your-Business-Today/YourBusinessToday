const monthsAfterDay = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const monthsOnTheirOwn = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];

export function polishDayAndMonth(isoDate: string): string {
	const [, month, day] = isoDate.split('-').map(Number);
	return `${day} ${monthsAfterDay[month - 1]}`;
}

export function polishDayMonthAndYear(day: number, isoDate: string): string {
	const [year, month] = isoDate.split('-').map(Number);
	return `${day} ${monthsAfterDay[month - 1]} ${year}`;
}

export function polishMonthAndYear(isoDate: string): string {
	const [year, month] = isoDate.split('-').map(Number);
	return `${monthsOnTheirOwn[month - 1]} ${year}`;
}
