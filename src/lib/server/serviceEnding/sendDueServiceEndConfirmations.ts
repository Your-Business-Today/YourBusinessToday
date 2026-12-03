import type { SupabaseClient } from '@supabase/supabase-js';
import { serviceEndConfirmationStates as states } from '$lib/data/serviceEnding/serviceEndConfirmation';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import { findConfirmationsWaiting } from './serviceEndConfirmations';
import { readServiceEndSendingSwitch } from './serviceEndSending';
import { sendServiceEndConfirmation } from './sendServiceEndConfirmation';

const noMarker = '';

/** The daily run: when staff have switched it on, sends every drafted confirmation in the name of whoever moved the switch. */
export async function sendDueServiceEndConfirmations(service: SupabaseClient): Promise<WatchOutcome> {
	const sending = await readServiceEndSendingSwitch(service);
	const waiting = await findConfirmationsWaiting(service);
	const drafted = waiting.filter((confirmation) => confirmation.state === states.drafted);
	const heldCount = waiting.length - drafted.length;
	if (!sending.isAutomatic) return outcomeOf(0, `Sending by itself is off, so ${drafted.length} drafted wait for one press and ${heldCount} are held.`);
	const reasons: string[] = [];
	let sentCount = 0;
	for (const confirmation of drafted) {
		const sent = await sendServiceEndConfirmation(service, confirmation.id, sending.switchedBy);
		if (sent.isSent) sentCount += 1;
		if (!sent.isSent) reasons.push(sent.reason);
	}
	return outcomeOf(sentCount, `${sentCount} sent, ${reasons.length} not sent, ${heldCount} held. ${reasons.join(' ')}`.trim());
}

function outcomeOf(rowsWritten: number, note: string): WatchOutcome {
	return { rowsWritten, resumeMarker: noMarker, note, isFinished: true };
}
