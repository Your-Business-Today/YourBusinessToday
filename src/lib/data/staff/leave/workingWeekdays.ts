import type { FieldCheck } from '$lib/data/fieldChecks';
import { mondayToFriday, weekdays } from './leaveRules';

export const workingWeekdaysRefusal =
	'workingWeekdays lists the days they work, each once, Monday 1 to Sunday 7, such as [1, 2, 3, 4, 5]; leave out for Monday to Friday.';

const listSeparator = ',';

function weekdaysGiven(value: unknown): unknown[] | null {
	if (Array.isArray(value)) return value;
	if (typeof value === 'string') return value.split(listSeparator);
	return null;
}

const asWeekday = (value: unknown) => (typeof value === 'string' && value.trim() !== '' ? Number(value) : value);

/** The days of the week a person works, each once and in order, or Monday to Friday when left out. */
export function checkWorkingWeekdays(value: unknown): FieldCheck<number[]> {
	const isLeftOut = value === undefined || value === null || value === '';
	if (isLeftOut) return { value: [...mondayToFriday] };
	const given = weekdaysGiven(value);
	if (given === null || given.length === 0) return { refusal: workingWeekdaysRefusal };
	const numbers = given.map(asWeekday);
	const isEachAWeekday = numbers.every((number) => weekdays.some((weekday) => weekday === number));
	const isEachOnce = new Set(numbers).size === numbers.length;
	if (!isEachAWeekday || !isEachOnce) return { refusal: workingWeekdaysRefusal };
	return { value: (numbers as number[]).sort((first, second) => first - second) };
}
