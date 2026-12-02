import type { PreOnboardingAnswers } from '$lib/data/preOnboarding/validatePreOnboardingAnswers';

/** Where one input to a figure came from: the prospect's own answer, or an assumption stated because they skipped it. */
export type FigureBasis = { label: string; statement: string; isAssumption: boolean };

/** A number the savings screen shows, with every answer and assumption it was worked out from. */
export type Figure = { amount: number; basis: FigureBasis[] };

/** A value used when an answer was skipped, with the reason it is a fair stand-in. */
export type Assumption<Value> = { value: Value; reason: string };

/** A stated assumption that no answer could replace, such as the weeks a year someone works. */
export function statedAssumption(label: string, amount: number, statement: string): Figure {
	return { amount, basis: [{ label, statement, isAssumption: true }] };
}

function answered(label: string, said: string): FigureBasis {
	return { label, statement: `They answered ${said}.`, isAssumption: false };
}

function assumed(label: string, said: string, reason: string): FigureBasis {
	return { label, statement: `Not answered, so taken as ${said}: ${reason}`, isAssumption: true };
}

function assumedNumber(label: string, assumption: Assumption<number>): Figure {
	const said = String(assumption.value);
	return { amount: assumption.value, basis: [assumed(label, said, assumption.reason)] };
}

/** A number the prospect gave, or the stated assumption when they left it blank. */
export function numberAnswer(answers: PreOnboardingAnswers, key: string, label: string, assumption: Assumption<number>): Figure {
	const given = answers[key];
	const isSkipped = typeof given !== 'number';
	if (isSkipped) return assumedNumber(label, assumption);
	const said = String(given);
	return { amount: given, basis: [answered(label, said)] };
}

/** One of a list of choices the prospect picked, turned into a number, or the stated choice when they left it blank. */
export function choiceAnswer(answers: PreOnboardingAnswers, key: string, label: string, amounts: Record<string, number>, assumption: Assumption<string>): Figure {
	const given = answers[key];
	const isKnownChoice = typeof given === 'string' && given in amounts;
	if (isKnownChoice) return { amount: amounts[given], basis: [answered(label, given)] };
	return { amount: amounts[assumption.value], basis: [assumed(label, assumption.value, assumption.reason)] };
}

/** The bases of several figures as one list, each said once. */
export function basisOf(figures: Figure[]): FigureBasis[] {
	const bases = figures.flatMap((figure) => figure.basis);
	return bases.filter((basis, index) => bases.findIndex((other) => other.label === basis.label) === index);
}

/** A figure worked out from others, carrying all of their bases. */
export function derivedFigure(amount: number, from: Figure[]): Figure {
	return { amount, basis: basisOf(from) };
}
