import { buildSeenFields, buildSeenLimits, buildSeenOutcomes, type BuildSeenOutcome, type SeenLine } from './buildSeenRules';

export type BuildSeenRefusal = { refusal: string };

const { mostLines, longestLine, longestSeen } = buildSeenLimits;
const allowedOutcomes: string[] = Object.values(buildSeenOutcomes);
const lineFields: string[] = [buildSeenFields.line, buildSeenFields.outcome, buildSeenFields.seen];

export function isRefusedBuildSeen(read: SeenLine[] | BuildSeenRefusal): read is BuildSeenRefusal {
	return !Array.isArray(read);
}

function textWithin(sent: Record<string, unknown>, field: string, longest: number): string | BuildSeenRefusal {
	const value = sent[field];
	if (typeof value !== 'string') return { refusal: `${field} must be text.` };
	const text = value.trim();
	const isWithin = text.length >= 1 && text.length <= longest;
	return isWithin ? text : { refusal: `${field} is between 1 and ${longest} characters.` };
}

function outcomeOf(sent: Record<string, unknown>): BuildSeenOutcome | BuildSeenRefusal {
	const outcome = sent[buildSeenFields.outcome];
	const isAllowed = typeof outcome === 'string' && allowedOutcomes.includes(outcome);
	return isAllowed ? (outcome as BuildSeenOutcome) : { refusal: `${buildSeenFields.outcome} is one of ${allowedOutcomes.join(', ')}.` };
}

function seenLineOf(sent: unknown): SeenLine | BuildSeenRefusal {
	const isObject = typeof sent === 'object' && sent !== null && !Array.isArray(sent);
	if (!isObject) return { refusal: `each of ${buildSeenFields.lines} is an object with ${lineFields.join(', ')}.` };
	const fields = sent as Record<string, unknown>;
	const unknown = Object.keys(fields).filter((field) => !lineFields.includes(field));
	if (unknown.length > 0) return { refusal: `${unknown.join(', ')} is not a field of a line: send only ${lineFields.join(', ')}.` };
	const line = textWithin(fields, buildSeenFields.line, longestLine);
	if (typeof line !== 'string') return line;
	const outcome = outcomeOf(fields);
	if (typeof outcome !== 'string') return outcome;
	const seen = textWithin(fields, buildSeenFields.seen, longestSeen);
	if (typeof seen !== 'string') return seen;
	return { line, outcome, seen };
}

/** What was seen of a build as sent, or a refusal naming the field and its limit: nothing is cut to fit or guessed. */
export function validateBuildSeen(sent: Record<string, unknown>): SeenLine[] | BuildSeenRefusal {
	const unknown = Object.keys(sent).filter((field) => field !== buildSeenFields.lines);
	if (unknown.length > 0) return { refusal: `${unknown.join(', ')} is not a field of a check: send only ${buildSeenFields.lines}.` };
	const sentLines = sent[buildSeenFields.lines];
	const isWithin = Array.isArray(sentLines) && sentLines.length >= 1 && sentLines.length <= mostLines;
	if (!isWithin) return { refusal: `${buildSeenFields.lines} is a list of 1 to ${mostLines} lines.` };
	const seenLines: SeenLine[] = [];
	for (const sentLine of sentLines) {
		const seenLine = seenLineOf(sentLine);
		if ('refusal' in seenLine) return seenLine;
		seenLines.push(seenLine);
	}
	return seenLines;
}
