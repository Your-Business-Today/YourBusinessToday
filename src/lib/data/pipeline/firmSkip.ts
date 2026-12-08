import { formatBritishDate } from '../britishDate';
import { skippedReason } from '../approaches/approachRules';
import { skipNoteOpening } from './skipNote';
import type { PipelineFacts } from './pipelineFacts';

/** When a firm came off the Pipeline, and why in the words of whoever took it off; empty when nobody said. */
export type FirmSkip = { skippedAt: string; why: string };

/** The reason a skip's note holds, without the opening every skip note shares. */
export function reasonInSkipNote(body: string): string {
	return body.startsWith(skipNoteOpening) ? body.slice(skipNoteOpening.length) : body;
}

/** The reason a firm's suppression gives, when it says more than that the firm was skipped on the Pipeline: an opt-out names itself. */
export function reasonInSuppression(reason: string): string {
	return reason === skippedReason ? '' : reason;
}

/** The line a skipped firm's row says: "Skipped 8 Dec 2026: part of a national chain". */
export function skippedLine({ skippedAt, why }: FirmSkip): string {
	const skippedOn = formatBritishDate(skippedAt);
	return why === '' ? `Skipped ${skippedOn}. No reason given.` : `Skipped ${skippedOn}: ${why}`;
}

/** The skipped firms, the latest skipped first; a firm with no skip kept, such as one whose email was withheld, comes last. */
export function latestSkippedFirst(firms: PipelineFacts[], skips: Map<string, FirmSkip>): PipelineFacts[] {
	const skippedAtOf = ({ companyNumber }: PipelineFacts) => skips.get(companyNumber)?.skippedAt ?? '';
	return [...firms].sort((first, second) => skippedAtOf(second).localeCompare(skippedAtOf(first)));
}
