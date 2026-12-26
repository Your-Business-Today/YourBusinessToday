import type { SupabaseClient } from '@supabase/supabase-js';
import { callerMessageLimits, type CallerMessageGiven } from '$lib/data/phoneLines/receptionist/callerMessage';
import { findReceptionistOnLine, type HeldReceptionist } from '../receptionistRecord';
import { keepCallerMessage, readMessagesOfCall } from './callerMessageRecord';
import { landOrRecordFailure } from './landCallerMessage';

/** What the receptionist is told of a message, for it to tell the caller. */
export type MessageAnswer = { taken: boolean; note: string };

const taken: MessageAnswer = { taken: true, note: 'The message is taken. Say it will be passed on. Do not say when or whether anyone will ring back.' };
const notAnswering: MessageAnswer = { taken: false, note: 'Not taken: messages cannot be taken on this line now. Apologise and ask the caller to ring again later.' };
const enoughTaken: MessageAnswer = {
	taken: false,
	note: `Not taken: ${callerMessageLimits.mostOnOneCall} messages have been taken on this call, which is the most. Say so, and that those will be passed on.`
};

async function landKeptMessage(service: SupabaseClient, receptionist: HeldReceptionist, given: CallerMessageGiven): Promise<void> {
	const messages = await readMessagesOfCall(service, receptionist.lineId, given.callId);
	const kept = messages.find(({ message }) => message === given.message);
	if (kept !== undefined) await landOrRecordFailure(service, receptionist, kept);
}

/** Keeps a caller's message, then lands it. A message kept but not yet landed is still taken. */
export async function takeCallerMessage(service: SupabaseClient, lineId: string, given: CallerMessageGiven): Promise<MessageAnswer> {
	const receptionist = await findReceptionistOnLine(service, lineId);
	if (receptionist === null || !receptionist.isAnswering) return notAnswering;
	const earlier = await readMessagesOfCall(service, lineId, given.callId);
	const isRepeat = earlier.some(({ message }) => message === given.message);
	const isFull = earlier.length >= callerMessageLimits.mostOnOneCall;
	if (isFull && !isRepeat) return enoughTaken;
	await keepCallerMessage(service, lineId, given);
	await landKeptMessage(service, receptionist, given);
	return taken;
}
