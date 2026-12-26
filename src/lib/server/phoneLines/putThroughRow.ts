import type { PutThroughPerson } from '$lib/data/phoneLines/phoneLine';

type Row = Record<string, unknown>;

export const putThroughColumns = 'id, name, number, when_to_use, is_rung_first, added_at';

function inOrderAdded(rows: Row[]): Row[] {
	return [...rows].sort((first, second) => String(first.added_at).localeCompare(String(second.added_at)));
}

function parsePutThrough(row: Row): PutThroughPerson {
	const account = (row.account ?? {}) as Row;
	return {
		id: String(row.id),
		name: String(row.name),
		number: String(row.number),
		whenToUse: String(row.when_to_use),
		isRungFirst: row.is_rung_first === true,
		accountEmail: typeof account.email === 'string' ? account.email : null
	};
}

/** The people a line may put callers through to, in the order they were added. */
export function putThroughPeopleIn(rows: Row[]): PutThroughPerson[] {
	return inOrderAdded(rows).map(parsePutThrough);
}
