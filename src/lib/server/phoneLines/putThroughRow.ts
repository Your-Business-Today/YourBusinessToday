import type { CallHours, PutThroughPerson } from '$lib/data/phoneLines/phoneLine';

const hoursAndMinutes = 5;

type Row = Record<string, unknown>;

export const putThroughColumns = 'id, name, number, when_to_use, is_rung_first, added_at';

/** The same with the hours the receptionist may ring each of them in (0519), which the call doors read apart from the line, so that they answer calls before it has run. */
export const putThroughWithHoursColumns = `${putThroughColumns}, passed_on_from, passed_on_until, is_passed_on_every_day`;

/** A time column's hours and minutes: "08:00" of "08:00:00". */
export function timeOfDayOf(value: unknown): string {
	return String(value).slice(0, hoursAndMinutes);
}

function inOrderAdded(rows: Row[]): Row[] {
	return [...rows].sort((first, second) => String(first.added_at).localeCompare(String(second.added_at)));
}

function callHoursOf(row: Row): CallHours | null {
	const { passed_on_from: from, passed_on_until: until } = row;
	const areHeld = typeof from === 'string' && typeof until === 'string';
	return areHeld ? { from: timeOfDayOf(from), until: timeOfDayOf(until), isEveryDay: row.is_passed_on_every_day === true } : null;
}

function parsePutThrough(row: Row): PutThroughPerson {
	const account = (row.account ?? {}) as Row;
	return {
		id: String(row.id),
		name: String(row.name),
		number: String(row.number),
		whenToUse: String(row.when_to_use),
		isRungFirst: row.is_rung_first === true,
		accountEmail: typeof account.email === 'string' ? account.email : null,
		callHours: callHoursOf(row)
	};
}

/** The people a line may put callers through to, in the order they were added. */
export function putThroughPeopleIn(rows: Row[]): PutThroughPerson[] {
	return inOrderAdded(rows).map(parsePutThrough);
}
