import { bankFeedLimits } from './bankFeedRules';

/** What a night's run brought in, as the feed and the run log say it. */
export type FeedNightCounts = { addedCount: number; matchedCount: number; broughtInTo: string | null };

const nothing = 0;

/** One sentence on what the night brought in, for the feed's last-run note and the watch log. */
export function describeFeedNight(night: FeedNightCounts): string {
	if (night.broughtInTo === null) return 'Nothing to bring in yet.';
	if (night.addedCount === nothing) return `No new lines; the books hold Starling's statement to ${night.broughtInTo}.`;
	const matched = night.matchedCount === nothing ? 'none matched by the rules' : `${night.matchedCount} matched by the rules`;
	return `${night.addedCount} new lines to ${night.broughtInTo}, ${matched}.`;
}

/** The note as the feed keeps it, at most the column's length. */
export function keptNoteOf(note: string): string {
	return note.slice(0, bankFeedLimits.noteLength);
}
