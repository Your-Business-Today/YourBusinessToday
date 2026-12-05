import type { Skipped } from '$lib/server/pipeline/skipFirm';

/** What a skip did, in a sentence for the page and the connector alike. */
export function describeSkip(skipped: Skipped): string {
	const takenOut = skipped.draftsTakenOut === 0 ? '' : ` Its unsent email was taken out.`;
	const noteKept = skipped.isNoteKept ? ' The reason is kept on the firm as a note.' : '';
	return `Skipped ${skipped.companyNumber}: it is off the Pipeline and is not researched or written to again.${takenOut}${noteKept}`;
}
