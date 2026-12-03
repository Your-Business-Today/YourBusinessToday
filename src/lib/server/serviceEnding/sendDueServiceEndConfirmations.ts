import type { SupabaseClient } from '@supabase/supabase-js';
import { serviceEndConfirmationStates as states } from '$lib/data/serviceEnding/serviceEndConfirmation';
import { ukClockAt } from '$lib/data/ukClock';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import { runDueExitSteps } from './exitSteps/runDueExitSteps';
import { findConfirmationsWaiting } from './serviceEndConfirmations';
import { readServiceEndSendingSwitch, type ServiceEndSendingSwitch } from './serviceEndSending';
import { sendServiceEndConfirmation } from './sendServiceEndConfirmation';

const noMarker = '';

/**
 * The daily run: when staff have switched it on, sends every drafted confirmation in the name of whoever moved the
 * switch, then takes the exit steps whose days have come; either way it names the steps that wait on a person.
 */
export async function sendDueServiceEndConfirmations(service: SupabaseClient): Promise<WatchOutcome> {
	const sending = await readServiceEndSendingSwitch(service);
	const confirmations = await sendDrafts(service, sending);
	const exits = await runDueExitSteps(service, sending, ukClockAt(new Date()).date);
	const note = [confirmations.note, `${exits.takenCount} exit steps taken.`, ...exits.sentences].join(' ');
	return { rowsWritten: confirmations.sentCount + exits.takenCount, resumeMarker: noMarker, note, isFinished: true };
}

async function sendDrafts(service: SupabaseClient, sending: ServiceEndSendingSwitch): Promise<{ sentCount: number; note: string }> {
	const waiting = await findConfirmationsWaiting(service);
	const drafted = waiting.filter((confirmation) => confirmation.state === states.drafted);
	const heldCount = waiting.length - drafted.length;
	if (!sending.isAutomatic) return { sentCount: 0, note: `Sending by itself is off, so ${drafted.length} drafted wait for one press and ${heldCount} are held.` };
	const reasons: string[] = [];
	let sentCount = 0;
	for (const confirmation of drafted) {
		const sent = await sendServiceEndConfirmation(service, confirmation.id, sending.switchedBy);
		if (sent.isSent) sentCount += 1;
		if (!sent.isSent) reasons.push(sent.reason);
	}
	return { sentCount, note: `${sentCount} sent, ${reasons.length} not sent, ${heldCount} held. ${reasons.join(' ')}`.trim() };
}
