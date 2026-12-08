import { contextKinds, contextLimits, type AddedText } from '../prospectContext/contextRules';

/** How the note a skip keeps begins, before the reason in the skipper's own words. */
export const skipNoteOpening = 'Skipped: ';

/** The longest reason a skip takes, so the note it is kept as fits the note's column. */
export const longestSkipReason = contextLimits.longestBody - skipNoteOpening.length;

export const skipReasonTooLong = `That reason is too long: it holds at most ${longestSkipReason} characters. The firm was not skipped.`;

/** The note a skip keeps on the firm, or none when no reason was given. */
export type SkipNote = { kept: AddedText | null };

/** Reads why a firm is skipped as the note kept on it; a reason too long for the column is refused, never cut. */
export function readSkipNote(why: string): SkipNote | string {
	const reason = why.trim();
	if (reason === '') return { kept: null };
	if (reason.length > longestSkipReason) return skipReasonTooLong;
	return { kept: { kind: contextKinds.note, body: `${skipNoteOpening}${reason}` } };
}
