import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallerMessage, CallerMessageGiven, CallerMessageKind } from '$lib/data/phoneLines/receptionist/callerMessage';

type Row = Record<string, unknown>;

export const callerMessagesTable = 'phone_line_messages';

/** Every column of a message the site reads. */
export const callerMessageColumns =
	'id, phone_line_id, agent_call_id, kind, asked_for, caller_name, caller_company, callback_number, message, is_urgent, ' +
	'taken_at, landed_at, landed_for, todo_id, client_id, task_id';

/** Who a message landed with, and what it was raised as. */
export type MessageLanding = { landedFor: string; todoId: string | null; clientId: string | null; taskId: string | null };

function textOrNull(value: unknown): string | null {
	return typeof value === 'string' ? value : null;
}

export function parseCallerMessage(row: Row): CallerMessage {
	return {
		id: String(row.id),
		lineId: String(row.phone_line_id),
		callId: String(row.agent_call_id),
		kind: row.kind as CallerMessageKind,
		askedFor: String(row.asked_for),
		callerName: String(row.caller_name),
		callerCompany: String(row.caller_company),
		callbackNumber: String(row.callback_number),
		message: String(row.message),
		isUrgent: row.is_urgent === true,
		takenAt: String(row.taken_at),
		landedAt: textOrNull(row.landed_at),
		landedFor: textOrNull(row.landed_for),
		todoId: textOrNull(row.todo_id),
		clientId: textOrNull(row.client_id),
		taskId: textOrNull(row.task_id)
	};
}

/** Keeps a message under its line and call; the same words given twice on one call are kept once. */
export async function keepCallerMessage(service: SupabaseClient, lineId: string, given: CallerMessageGiven): Promise<void> {
	const row = {
		phone_line_id: lineId,
		agent_call_id: given.callId,
		kind: given.kind,
		asked_for: given.askedFor,
		caller_name: given.callerName,
		caller_company: given.callerCompany,
		callback_number: given.callbackNumber,
		message: given.message,
		is_urgent: given.isUrgent
	};
	const options = { onConflict: 'agent_call_id,message_key', ignoreDuplicates: true };
	const { error } = await service.from(callerMessagesTable).upsert(row, options);
	if (error) throw error;
}

/** The messages taken on one call of a line, in the order they were given. */
export async function readMessagesOfCall(supabase: SupabaseClient, lineId: string, callId: string): Promise<CallerMessage[]> {
	const { data, error } = await supabase
		.from(callerMessagesTable)
		.select(callerMessageColumns)
		.eq('phone_line_id', lineId)
		.eq('agent_call_id', callId)
		.order('taken_at');
	if (error) throw error;
	const rows: unknown[] = data ?? [];
	return rows.map((row) => parseCallerMessage(row as Row));
}

export async function recordLanding(service: SupabaseClient, messageId: string, landing: MessageLanding): Promise<void> {
	const columns = {
		landed_at: new Date().toISOString(),
		landed_for: landing.landedFor,
		todo_id: landing.todoId,
		client_id: landing.clientId,
		task_id: landing.taskId
	};
	const { error } = await service.from(callerMessagesTable).update(columns).eq('id', messageId);
	if (error) throw error;
}
