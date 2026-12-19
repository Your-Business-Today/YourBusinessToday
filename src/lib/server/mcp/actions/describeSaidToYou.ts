import { excerpt } from './describeOwedTasks';
import { formatBritishDate } from '$lib/data/britishDate';
import { saidToYouHeading, saidToYouReasonLabels } from '$lib/data/saidToYou';
import type { SaidToYou } from '$lib/server/saidToYou/saidToYouRecord';

const seenGuidance =
	'Bring each to the person: it stays here until they answer on that goal or task with post_message, or ' +
	'mark_said_to_me_seen marks it seen once they have read it. Nothing here is a question for you to answer ' +
	'yourself unless it says so.';

/** The section of what was said to the person and not yet seen, as list_waiting_on_me and the summary word it. */
export function describeSaidToYou(said: SaidToYou[]): string[] {
	if (said.length === 0) return [];
	return [`## ${saidToYouHeading} (${said.length})`, seenGuidance, ...said.map(saidLine), ''];
}

/** Who said it, when, and the start of what was said. */
export function saidDetail(entry: SaidToYou): string {
	const { authorName, createdAt, body, count } = entry;
	const more = count > 1 ? ` (${count} things said since you last looked)` : '';
	const words = body === '' ? '' : `: ${excerpt(body)}`;
	return `${saidToYouReasonLabels[entry.reason]}. ${authorName || 'Someone'}, ${formatBritishDate(createdAt)}${words}${more}`;
}

function saidLine(entry: SaidToYou): string {
	const { subjectKind, subjectId, subjectTitle, projectName } = entry;
	return `- "${subjectTitle}" on ${projectName} (${subjectKind} id: ${subjectId}). ${saidDetail(entry)}`;
}
