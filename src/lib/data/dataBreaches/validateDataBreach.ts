import { dataBreachLimits, breachDecisions, reportedDecision, type BreachDecisionKind } from './dataBreachRules';
import { readMoment } from './readMoment';

const { longestWhatHappened, longestWhoIsAffected, longestCorrection, longestReason } = dataBreachLimits;

export type BreachDraft = { foundAt: string; whatHappened: string; whoIsAffected: string };
export type DecisionDraft = { decision: BreachDecisionKind; reason: string; toldIcoAt: string | null };

const momentWords = 'as YYYY-MM-DDTHH:MM on a UK clock, or ISO 8601 with its offset';

function textOf(input: Record<string, unknown>, field: string): string {
	return String(input[field] ?? '').trim();
}

function isWithin(text: string, longest: number): boolean {
	return text.length >= 1 && text.length <= longest;
}

/** When something happened, not later than now, or a refusal naming the field. */
function pastMoment(text: string, field: string, now: Date): string | Date {
	const moment = readMoment(text);
	if (moment === null) return `${field} is a moment ${momentWords}.`;
	if (moment > now) return `${field} cannot be later than now.`;
	return moment;
}

/** A breach as told, or a refusal naming the field: nothing is cut to fit or guessed. */
export function validateDataBreach(input: Record<string, unknown>, now: Date): BreachDraft | string {
	const [whatHappened, whoIsAffected] = [textOf(input, 'whatHappened'), textOf(input, 'whoIsAffected')];
	const foundAt = pastMoment(textOf(input, 'foundAt'), 'foundAt', now);
	if (typeof foundAt === 'string') return foundAt;
	if (!isWithin(whatHappened, longestWhatHappened)) return `whatHappened is between 1 and ${longestWhatHappened} characters.`;
	if (!isWithin(whoIsAffected, longestWhoIsAffected)) return `whoIsAffected is between 1 and ${longestWhoIsAffected} characters: whose data, and how many people.`;
	return { foundAt: foundAt.toISOString(), whatHappened, whoIsAffected };
}

export function validateBreachCorrection(input: Record<string, unknown>): string | { correction: string } {
	const correction = textOf(input, 'correction');
	if (!isWithin(correction, longestCorrection)) return `correction is between 1 and ${longestCorrection} characters.`;
	return { correction };
}

/** A decision to tell the ICO or not, with its reason; when the ICO was told is given exactly when it was reported. */
export function validateBreachDecision(input: Record<string, unknown>, foundAt: string, now: Date): DecisionDraft | string {
	const [decision, reason, toldIcoAt] = ['decision', 'reason', 'toldIcoAt'].map((field) => textOf(input, field));
	const isDecision = (breachDecisions as readonly string[]).includes(decision);
	if (!isDecision) return `decision must be one of ${breachDecisions.join(', ')}.`;
	if (!isWithin(reason, longestReason)) return `reason is between 1 and ${longestReason} characters: why it was or was not reported.`;
	if (decision !== reportedDecision) return toldIcoAt === '' ? { decision: decision as BreachDecisionKind, reason, toldIcoAt: null } : 'toldIcoAt is left empty when the breach was not reported.';
	const told = pastMoment(toldIcoAt, 'toldIcoAt', now);
	if (typeof told === 'string') return told;
	if (told < new Date(foundAt)) return 'toldIcoAt cannot be before the breach was found.';
	return { decision: reportedDecision, reason, toldIcoAt: told.toISOString() };
}
