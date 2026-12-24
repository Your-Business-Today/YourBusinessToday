import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallOut, CallOutEngineer } from '$lib/data/phoneLines/callOuts/callOut';
import { callOutMoveRefusal, callOutRefusals, CallOutSteps, validateCallOutMove, type CallOutMove } from '$lib/data/phoneLines/callOuts/callOutMove';
import { acceptedText } from '$lib/data/phoneLines/callOuts/callerTextWords';
import { callOutEngineerTable, callOutTable } from './callOutRecord';
import { CallerTextKinds, sendCallerText } from './sendCallerText';

/** What was done, as a sentence for the engineer. */
export type CallOutMoved = { message: string };

type CallOutChange = Record<string, string | boolean>;

function changeFor(move: CallOutMove, engineer: CallOutEngineer, now: string): CallOutChange {
	const changes: Record<CallOutMove['step'], CallOutChange> = {
		[CallOutSteps.accept]: { accepted_by: engineer.name },
		[CallOutSteps.finish]: { finished_at: now, has_complaint: move.hasComplaint },
		[CallOutSteps.cancel]: { cancelled_at: now }
	};
	return changes[move.step];
}

async function changeIfUnmoved(service: SupabaseClient, callOut: CallOut, change: CallOutChange): Promise<boolean> {
	const openCallOut = service.from(callOutTable).update(change).eq('id', callOut.id).is('finished_at', null).is('cancelled_at', null);
	const { acceptedBy } = callOut;
	const asItStood = acceptedBy === null ? openCallOut.is('accepted_by', null) : openCallOut.eq('accepted_by', acceptedBy);
	const { data, error } = await asItStood.select('id');
	if (error) throw error;
	return (data ?? []).length > 0;
}

async function textCallerWhoIsComing(service: SupabaseClient, callOut: CallOut, engineer: CallOutEngineer): Promise<boolean> {
	if (callOut.callerNumber === null) return false;
	const { phoneLineId, lineNumber, agentCallId, companyName } = callOut;
	const body = acceptedText(companyName, engineer.name);
	const text = { phoneLineId, lineNumber, agentCallId, kind: CallerTextKinds.accepted, to: callOut.callerNumber, body };
	return sendCallerText(service, text).catch((failure: unknown) => {
		console.error('accepted text not sent', agentCallId, failure instanceof Error ? failure.message : String(failure));
		return false;
	});
}

async function recordAcceptance(service: SupabaseClient, engineer: CallOutEngineer, now: string): Promise<void> {
	const { error } = await service.from(callOutEngineerTable).update({ accepted_at: now }).eq('token', engineer.token);
	if (error) throw error;
}

async function acceptedMessage(service: SupabaseClient, callOut: CallOut, engineer: CallOutEngineer, now: string): Promise<string> {
	await recordAcceptance(service, engineer, now);
	const isCallerTexted = await textCallerWhoIsComing(service, callOut, engineer);
	if (isCallerTexted) return 'Accepted. The caller has been texted that you are on your way.';
	return 'Accepted. The caller could not be texted, so please ring them.';
}

/**
 * Takes an engineer's step on a call-out: accepting it, which texts the caller who is coming, finishing it or
 * cancelling it. Another engineer accepting it takes it over, and the caller is texted the new name. Two engineers
 * pressing at once leave it with the first. Answers what was done, or the sentence saying why not.
 */
export async function moveCallOutOn(
	service: SupabaseClient,
	callOut: CallOut,
	engineer: CallOutEngineer,
	given: Record<string, string>
): Promise<CallOutMoved | string> {
	const move = validateCallOutMove(given);
	if (typeof move === 'string') return move;
	const refusal = callOutMoveRefusal(callOut, move.step, engineer.name);
	if (refusal !== null) return refusal;
	const now = new Date().toISOString();
	const isMoved = await changeIfUnmoved(service, callOut, changeFor(move, engineer, now));
	if (!isMoved) return callOutRefusals.movedMeanwhile;
	if (move.step === CallOutSteps.accept) return { message: await acceptedMessage(service, callOut, engineer, now) };
	return { message: move.step === CallOutSteps.finish ? 'Finished. Thank you.' : 'Cancelled. Nobody else needs to go.' };
}
