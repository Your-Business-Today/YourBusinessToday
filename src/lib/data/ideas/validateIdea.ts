import { ideaCategories, ideaLimits, isIdeaCategory } from './ideaRules';
import type { IdeaDraft } from './idea';

const { longestSummary, longestDetails } = ideaLimits;
const lineBreak = /[\n\r]/;

export const ideaFields = { summary: 'summary', details: 'details', category: 'category' } as const;

function textOf(input: Record<string, unknown>, field: string): string {
	return String(input[field] ?? '').trim();
}

function summaryRefusal(summary: string): string | null {
	const isWithin = summary.length >= 1 && summary.length <= longestSummary;
	if (!isWithin) return `summary is between 1 and ${longestSummary} characters: the idea in a line.`;
	if (lineBreak.test(summary)) return 'summary is one line: put the rest in details.';
	return null;
}

/** An idea as written, or a refusal naming the field: nothing is cut to fit or guessed. */
export function validateIdea(input: Record<string, unknown>): IdeaDraft | string {
	const [summary, details, category] = [ideaFields.summary, ideaFields.details, ideaFields.category].map((field) => textOf(input, field));
	const refusal = summaryRefusal(summary);
	if (refusal !== null) return refusal;
	if (details.length > longestDetails) return `details is at most ${longestDetails} characters.`;
	if (!isIdeaCategory(category)) return `category must be one of ${ideaCategories.join(', ')}.`;
	return { summary, details, category };
}
