import { isUuid } from '$lib/data/isUuid';
import { checkNamedFields, checkOptionalWords, type FieldCheck } from '$lib/data/fieldChecks';
import { checkRequiredDate } from '$lib/data/dateAndNumberChecks';
import { figuresThatMayBeNegative, payFigureNames, payLimits as limits, type PayFigureName } from './payRules';
import { payRefusals as refusals } from './payRefusals';
import type { PayLine } from './payFigures';

/** A pay period's days as given. */
export type PayPeriodGiven = { firstDay: string; lastDay: string; payDay: string };

/** A filing as given: every person's figures, and why it was filed again, if it is a correction. */
export type PayFilingGiven = { lines: PayLine[]; note: string };

const roundingRoom = 1e-6;

function isWholePennies(amount: number): boolean {
	const pence = amount * limits.penceInAPound;
	return Math.abs(pence - Math.round(pence)) < roundingRoom;
}

function checkAmount(value: unknown, name: PayFigureName): FieldCheck<number> {
	const refusal = refusals.figure(name);
	const amount = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
	if (typeof amount !== 'number' || !Number.isFinite(amount)) return { refusal };
	const lowest = figuresThatMayBeNegative.includes(name) ? -limits.largestAmount : 0;
	const isInRange = amount >= lowest && amount <= limits.largestAmount;
	if (!isInRange || !isWholePennies(amount)) return { refusal };
	return { value: amount };
}

const lineChecks = Object.fromEntries([
	['staffMemberId', (value: unknown) => (typeof value === 'string' && isUuid(value) ? { value } : { refusal: refusals.staffMemberId })],
	...payFigureNames.map((name) => [name, (value: unknown) => checkAmount(value, name)])
]) as Record<keyof PayLine, (value: unknown) => FieldCheck<unknown>>;

function validateLine(value: unknown): PayLine | string {
	if (typeof value !== 'object' || value === null) return refusals.staffMemberId;
	const checked = checkNamedFields(value as Record<string, unknown>, ['staffMemberId', ...payFigureNames], lineChecks);
	if (typeof checked === 'string') return checked;
	return checked as PayLine;
}

/** A period's first, last and pay days, or a refusal naming the field. */
export function validatePayPeriod(input: Record<string, unknown>): PayPeriodGiven | string {
	const checked = checkNamedFields(input, ['firstDay', 'lastDay', 'payDay'], {
		firstDay: (value) => checkRequiredDate(value, 'firstDay'),
		lastDay: (value) => checkRequiredDate(value, 'lastDay'),
		payDay: (value) => checkRequiredDate(value, 'payDay')
	});
	if (typeof checked === 'string') return checked;
	const given = checked as PayPeriodGiven;
	if (given.lastDay < given.firstDay) return 'lastDay cannot be before firstDay.';
	if (given.payDay < given.firstDay) return refusals.payDayBeforeStart;
	return given;
}

/** Every line of a filing against its columns, or the refusal naming the first that does not fit; nothing is repaired. */
export function validatePayFiling(input: Record<string, unknown>): PayFilingGiven | string {
	const { lines } = input;
	const isList = Array.isArray(lines) && lines.length > 0 && lines.length <= limits.mostLinesInAFiling;
	if (!isList) return refusals.lines;
	const note = checkOptionalWords(input.note, limits.note, refusals.note);
	if ('refusal' in note) return note.refusal;
	const checked = (lines as unknown[]).map(validateLine);
	const refusal = checked.find((line) => typeof line === 'string');
	if (refusal !== undefined) return refusal as string;
	return { lines: checked as PayLine[], note: note.value };
}
