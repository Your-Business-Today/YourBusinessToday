import { formatUkDateTime } from '$lib/data/britishDate';
import { bugFixTitlePrefix } from '$lib/data/userStoryRule';
import { buildSeenOutcomes, type SeenLine } from './buildSeenRules';

const longestFixTitle = 200;

function sentenceOf(seenLine: SeenLine): string {
	return `- **${seenLine.outcome}**: ${seenLine.line} — ${seenLine.seen}`;
}

/** The message a check leaves on its task: when the live site was looked at, and each line with what was seen. */
export function buildSeenMessage(lines: SeenLine[], checkedAt: string): string {
	return [`Looked at on the live site, ${formatUkDateTime(checkedAt)}:`, ...lines.map(sentenceOf)].join('\n');
}

function failedLinesOf(lines: SeenLine[]): SeenLine[] {
	return lines.filter((seenLine) => seenLine.outcome === buildSeenOutcomes.failed);
}

/** The FIX a failed check raises, titled with the first line that failed. */
export function fixTitleFor(lines: SeenLine[]): string {
	const [firstFailed] = failedLinesOf(lines);
	return `${bugFixTitlePrefix} not seen working on the live site: ${firstFailed.line}`.slice(0, longestFixTitle);
}

export function fixDetailsFor(task: { id: string; title: string }, lines: SeenLine[], checkedAt: string): string {
	return [
		`The check of the live site on ${formatUkDateTime(checkedAt)} did not see this working.`,
		'',
		`**The build**: ${task.title} (task ${task.id})`,
		'',
		'**What failed, and what was on screen**',
		...failedLinesOf(lines).map(sentenceOf)
	].join('\n');
}
