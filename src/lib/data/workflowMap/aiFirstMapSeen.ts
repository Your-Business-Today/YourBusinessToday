import { formatBritishDate } from '$lib/data/britishDate';

/** What staff are told about the day a business's own people first opened its AI-first map. */
export function aiFirstMapSeenSentence(firstSeenAt: string): string {
	return `Their own people first opened the AI-first map on ${formatBritishDate(firstSeenAt)}.`;
}
