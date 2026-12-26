import type { SupabaseClient } from '@supabase/supabase-js';
import { callerMessageKinds, type CallerMessage } from '$lib/data/phoneLines/receptionist/callerMessage';
import { landedNotes, landedTitle } from '$lib/data/phoneLines/receptionist/callerMessageWords';
import { isUniqueViolation } from '$lib/server/schema/uniqueViolation';
import { companyColumnFor, insertRaisedTodos } from '$lib/server/todos/raiseCompanyTodo';
import { recordOwnError } from '$lib/server/projectErrors/ownErrorLog';
import type { HeldReceptionist } from '../receptionistRecord';
import { recordLanding, type MessageLanding } from './callerMessageRecord';
import { findMessageRecipient } from './findMessageRecipient';
import { raisePhoneRequest, type LandingPlace } from './raisePhoneRequest';
import { recordPhoneLead } from './recordPhoneLead';

const whereLandingFails = 'landCallerMessage';

async function readLineName(service: SupabaseClient, lineId: string): Promise<string> {
	const { data, error } = await service.from('phone_lines').select('name').eq('id', lineId).single();
	if (error) throw error;
	return String(data.name);
}

/** The to-do takes the message's own id, so a message landed twice makes one; its owner alone is named as raising it, so nobody else reads it. */
async function addTodoFor(service: SupabaseClient, organisationId: string, message: CallerMessage, place: LandingPlace): Promise<string> {
	const company = await companyColumnFor(place.recipientId, organisationId);
	const row = {
		id: message.id,
		owner_account_id: place.recipientId,
		title: landedTitle(message),
		notes: landedNotes(message, place.lineName),
		created_by: place.recipientId,
		...company
	};
	const { error } = await insertRaisedTodos(service, [row]);
	const isRefused = error !== null && !isUniqueViolation(error as { code?: string });
	if (isRefused) throw error;
	return message.id;
}

async function landWith(service: SupabaseClient, receptionist: HeldReceptionist, message: CallerMessage, place: LandingPlace): Promise<MessageLanding> {
	const { organisationId } = receptionist;
	const isRequest = message.kind === callerMessageKinds.request;
	const isLead = message.kind === callerMessageKinds.lead;
	const taskId = isRequest ? await raisePhoneRequest(service, receptionist, message, place) : null;
	const landedFor = place.recipientId;
	if (taskId !== null) return { landedFor, taskId, todoId: null, clientId: null };
	const clientId = isLead ? await recordPhoneLead(service, organisationId, message) : null;
	const todoId = await addTodoFor(service, organisationId, message, place);
	return { landedFor, taskId, todoId, clientId };
}

/**
 * Gives a message to the person it is for: a request as a task on the line's requests project, a new customer as a lead
 * with a to-do to ring them, and anything else as a to-do. One that landed already is left as it is, and one nobody on
 * the company can be given stays among the company's messages.
 */
async function landCallerMessage(service: SupabaseClient, receptionist: HeldReceptionist, message: CallerMessage): Promise<void> {
	if (message.landedAt !== null) return;
	const recipientId = await findMessageRecipient(service, receptionist, message.askedFor);
	if (recipientId === null) return;
	const lineName = await readLineName(service, receptionist.lineId);
	const landing = await landWith(service, receptionist, message, { recipientId, lineName });
	await recordLanding(service, message.id, landing);
}

/**
 * Lands a message that is already kept. One that cannot be landed is still kept: the failure is counted among the site's
 * errors, never with the caller's words, and the message is landed again when the call's report arrives.
 */
export async function landOrRecordFailure(service: SupabaseClient, receptionist: HeldReceptionist, message: CallerMessage): Promise<void> {
	try {
		await landCallerMessage(service, receptionist, message);
	} catch (failure) {
		const reason = failure instanceof Error ? failure.name : 'the store refused it';
		await recordOwnError(`A caller's message was kept but not landed: ${reason}`, whereLandingFails);
	}
}
