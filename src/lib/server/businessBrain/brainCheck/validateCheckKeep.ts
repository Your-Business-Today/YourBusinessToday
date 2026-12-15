import { brainCheckLimits, brainCheckWords, isBrainCheckKind, type BrainCheckKind } from '$lib/data/brainCheck';
import { validateRecordId } from '$lib/data/isUuid';
import { trimmedText } from '$lib/data/trimmedText';
import { lengthRefusal } from '../businessBrainFieldRefusals';

/** A candidate kept as it is: the page, the kind of candidate, and why the person keeps it. */
export type CheckKeepGiven = { pageId: string; kind: BrainCheckKind; reason: string };

/** The keep as given, or a sentence naming the value that does not fit its column. */
export function validateCheckKeep(input: Record<string, unknown>): CheckKeepGiven | string {
	const pageId = trimmedText(input.pageId);
	const idRefusal = validateRecordId('pageId', pageId);
	if (idRefusal !== null) return idRefusal;
	const kind = trimmedText(input.kind);
	if (!isBrainCheckKind(kind)) return brainCheckWords.unknownKind;
	const reason = trimmedText(input.reason);
	const reasonRefusal = lengthRefusal('reason', reason, brainCheckLimits.longestKeepReason, true);
	if (reasonRefusal !== null) return reasonRefusal;
	return { pageId, kind, reason };
}
