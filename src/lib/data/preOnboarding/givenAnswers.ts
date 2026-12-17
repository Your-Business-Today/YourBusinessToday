import type { GivenAnswers, PreOnboardingAnswers } from './validatePreOnboardingAnswers';

/** The two presses on the answers page: keep them to come back to, or send them. */
export const answerPresses = { save: 'save', send: 'send' } as const;

export const pressName = 'press';

/** Every value a form sent, by name, a ticked card's boxes kept together under its one name. */
export function givenAnswersOf(formData: FormData): GivenAnswers {
	const given: GivenAnswers = {};
	for (const [name, value] of formData.entries()) given[name] = [...(given[name] ?? []), String(value)];
	return given;
}

/** The first value sent under each name, for the fields that take one value, such as the meeting's time and place. */
export function singleValuesOf(given: GivenAnswers): Record<string, string> {
	return Object.fromEntries(Object.entries(given).map(([name, values]) => [name, values[0] ?? '']));
}

/** Answers already kept, as the form gives them back, so a lead who saved comes back to what they picked. */
export function givenFromSaved(answers: PreOnboardingAnswers): GivenAnswers {
	return Object.fromEntries(Object.entries(answers).map(([key, value]) => [key, typeof value === 'string' ? [value] : value]));
}

/** Whether the lead pressed Save and come back, rather than sending their answers. */
export function isSavedToComeBack(given: GivenAnswers): boolean {
	const press = given[pressName]?.[0];
	return press === answerPresses.save;
}
