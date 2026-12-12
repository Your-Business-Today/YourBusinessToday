import { validateIsoDate } from '$lib/data/books/isoDate';
import type { FieldCheck } from './fieldChecks';

/** A date that must be given, written as 2026-11-30 and a real day. */
export function checkRequiredDate(value: unknown, fieldName: string): FieldCheck<string> {
	const refusal = validateIsoDate(fieldName, value);
	if (refusal !== null) return { refusal };
	return { value: value as string };
}

/** A date that may be left out or blank, read as none; otherwise written as 2026-11-30 and a real day. */
export function checkOptionalDate(value: unknown, fieldName: string): FieldCheck<string | null> {
	const isLeftOut = value === undefined || value === null || value === '';
	if (isLeftOut) return { value: null };
	return checkRequiredDate(value, fieldName);
}

/** A number in the column's range that lands on its step, given as a number or as the digits of one. */
export function checkNumberOnSteps(value: unknown, range: NumberRange, refusal: string): FieldCheck<number> {
	const number = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
	if (typeof number !== 'number' || !Number.isFinite(number)) return { refusal };
	const stepsFromLowest = (number - range.lowest) / range.step;
	const isOnStep = Math.abs(stepsFromLowest - Math.round(stepsFromLowest)) < stepTolerance;
	const isInRange = number >= range.lowest && number <= range.highest;
	if (!isOnStep || !isInRange) return { refusal };
	return { value: number };
}

/** The lowest and highest a number column holds, and the step its precision allows. */
export type NumberRange = { lowest: number; highest: number; step: number };

const stepTolerance = 1e-9;
const truthWords = ['true', 'on'];
const falseWords = ['false', 'off', ''];

/** A yes or no, given as true or false, or as a form's ticked box or chosen option. */
export function checkYesOrNo(value: unknown, refusal: string): FieldCheck<boolean> {
	if (typeof value === 'boolean') return { value };
	if (typeof value === 'string' && truthWords.includes(value)) return { value: true };
	if (typeof value === 'string' && falseWords.includes(value)) return { value: false };
	return { refusal };
}
