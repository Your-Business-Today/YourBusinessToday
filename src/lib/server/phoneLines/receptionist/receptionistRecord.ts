import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { isWaitingOnMigration } from '$lib/server/schema/migrationWaits';

export const receptionistsTable = 'phone_line_receptionists';

const receptionistColumns = 'phone_line_id, organisation_id, chatbot_id, agent_id, is_answering, line:phone_lines(organisation_id)';

/** A line's receptionist as the server holds it, with the id of its agent on ElevenLabs. */
export type HeldReceptionist = { lineId: string; organisationId: string; chatbotId: string; agentId: string; isAnswering: boolean };

type Row = Record<string, unknown>;

function heldReceptionistOf(row: Row): HeldReceptionist | null {
	const line = (row.line ?? {}) as Row;
	const organisationId = String(row.organisation_id);
	if (line.organisation_id !== organisationId) return null;
	return {
		lineId: String(row.phone_line_id),
		organisationId,
		chatbotId: String(row.chatbot_id),
		agentId: String(row.agent_id),
		isAnswering: row.is_answering === true
	};
}

async function findReceptionistWhere(supabase: SupabaseClient, column: string, value: string): Promise<HeldReceptionist | null> {
	const { data, error } = await supabase.from(receptionistsTable).select(receptionistColumns).eq(column, value).maybeSingle();
	if (await isWaitingOnMigration(error, 'findReceptionist')) return null;
	if (error) throw error;
	return data === null ? null : heldReceptionistOf(data as unknown as Row);
}

/** The receptionist set up on a line, or null when it has none or the line has since moved to another company. */
export async function findReceptionistOnLine(supabase: SupabaseClient, lineId: PhoneLine['id']): Promise<HeldReceptionist | null> {
	return findReceptionistWhere(supabase, 'phone_line_id', lineId);
}

/** The receptionist an agent on ElevenLabs answers as, or null when the agent is not one YBT keeps. */
export async function findReceptionistByAgent(supabase: SupabaseClient, agentId: string): Promise<HeldReceptionist | null> {
	return findReceptionistWhere(supabase, 'agent_id', agentId);
}
