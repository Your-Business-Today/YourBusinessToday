import { isUuid } from './isUuid';
import { privateLifeRefusal, privateLifeTopicOf } from './businessCapacity';
import { profileDatePattern } from './profileFactRules';
import { trimmedText } from './trimmedText';

/** Why a field of a fact cannot be kept, naming the field. */
export type Refusal = { refusal: string };

export function isRefusal(value: unknown): value is Refusal {
	return typeof value === 'object' && value !== null && Object.hasOwn(value, 'refusal');
}

/** Text that fits its column and is about business capacity; blank reads as null where it may be left out. */
export function factText(value: unknown, field: string, longest: number, isRequired: boolean): string | null | Refusal {
	const text = trimmedText(value);
	if (text === '' && isRequired) return { refusal: `${field} is needed, 1 to ${longest} characters.` };
	if (text === '') return null;
	if (text.length > longest) return { refusal: `${field} is at most ${longest} characters.` };
	const topic = privateLifeTopicOf(text);
	if (topic !== null) return { refusal: privateLifeRefusal(field, topic) };
	return text;
}

export function requiredFactText(value: unknown, field: string, longest: number): string | Refusal {
	return factText(value, field, longest, true) ?? { refusal: `${field} is needed, 1 to ${longest} characters.` };
}

export function factChoice<Choice extends string>(value: unknown, field: string, choices: Choice[]): Choice | Refusal {
	const choice = choices.find((candidate) => candidate === value);
	if (choice === undefined) return { refusal: `${field} is one of ${choices.join(', ')}.` };
	return choice;
}

export function factDate(value: unknown, field: string): string | null | Refusal {
	const date = trimmedText(value);
	if (date === '') return null;
	if (!profileDatePattern.test(date)) return { refusal: `${field} is a month as YYYY-MM or a year as YYYY.` };
	return date;
}

export function factId(value: unknown, field: string): string | null | Refusal {
	const id = trimmedText(value);
	if (id === '') return null;
	if (!isUuid(id)) return { refusal: `${field} is an id such as 00000000-0000-0000-0000-000000000000, as a list gives it.` };
	return id;
}

export function factList(value: unknown, field: string, most: number): unknown[] | Refusal {
	if (value === undefined || value === null) return [];
	if (!Array.isArray(value)) return { refusal: `${field} is a list.` };
	if (value.length > most) return { refusal: `${field} holds at most ${most}.` };
	return value;
}
