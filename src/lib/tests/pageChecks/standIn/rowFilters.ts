import type { MadeUpRow } from './madeUpData';

/** Whether a row passes one filter of a request. */
export type RowFilter = (row: MadeUpRow) => boolean;

type Comparison = (held: unknown, asked: string) => boolean;

const negation = 'not.';
const listOpening = '(';
const wildcards = /[*%]/g;

const comparisons: Record<string, Comparison> = {
	eq: (held, asked) => String(held) === asked,
	neq: (held, asked) => String(held) !== asked,
	gt: (held, asked) => isHeld(held) && compare(held, asked) > 0,
	gte: (held, asked) => isHeld(held) && compare(held, asked) >= 0,
	lt: (held, asked) => isHeld(held) && compare(held, asked) < 0,
	lte: (held, asked) => isHeld(held) && compare(held, asked) <= 0,
	is: (held, asked) => String(held ?? null) === asked,
	in: (held, asked) => listed(asked).includes(String(held)),
	like: (held, asked) => patternOf(asked, '').test(String(held)),
	ilike: (held, asked) => patternOf(asked, 'i').test(String(held))
};

/** The filter a request's `column=operator.value` asks for, or null when the stand-in does not read that operator. */
export function rowFilterFor(column: string, condition: string): RowFilter | null {
	const isNegated = condition.startsWith(negation);
	if (isNegated) return negated(column, condition);
	const separator = condition.indexOf('.');
	const comparison = comparisons[condition.slice(0, separator)];
	if (comparison === undefined) return null;
	const asked = condition.slice(separator + 1);
	return (row) => comparison(row[column], asked);
}

function negated(column: string, negatedCondition: string): RowFilter | null {
	const filter = rowFilterFor(column, negatedCondition.slice(negation.length));
	if (filter === null) return null;
	return (row) => !filter(row);
}

function isHeld(held: unknown): boolean {
	return held !== null && held !== undefined;
}

function compare(held: unknown, asked: string): number {
	if (typeof held === 'number') return held - Number(asked);
	return String(held).localeCompare(asked);
}

function listed(asked: string): string[] {
	const inside = asked.startsWith(listOpening) ? asked.slice(1, -1) : asked;
	return inside.split(',').map((value) => value.replace(/^"|"$/g, ''));
}

function patternOf(asked: string, flags: string): RegExp {
	const escaped = asked.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
	return new RegExp(`^${escaped.replace(wildcards, '.*')}$`, flags);
}
