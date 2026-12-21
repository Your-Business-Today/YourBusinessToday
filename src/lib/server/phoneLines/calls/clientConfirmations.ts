import type { SupabaseClient } from '@supabase/supabase-js';
import { clientConfirmationChannels, type ClientConfirmationChannel } from '$lib/data/phoneLines/clientConfirmation';

const confirmations = 'phone_line_client_confirmations';

/** How the line confirms a call-out to its caller (0512), read apart from the call doors' columns. */
export async function readClientConfirmationChannel(service: SupabaseClient, phoneLineId: string): Promise<ClientConfirmationChannel> {
	const { data, error } = await service.from('phone_lines').select('client_confirmation').eq('id', phoneLineId).maybeSingle();
	if (error) throw error;
	const channel: unknown = data?.client_confirmation;
	return channel === clientConfirmationChannels.text ? clientConfirmationChannels.text : clientConfirmationChannels.off;
}

/** Keeps the call as confirmed before anything is sent; false when it already was, so a report sent twice texts the caller once. */
export async function holdClientConfirmation(service: SupabaseClient, phoneLineId: string, agentCallId: string, channel: ClientConfirmationChannel): Promise<boolean> {
	const row = { phone_line_id: phoneLineId, agent_call_id: agentCallId, channel };
	const { data, error } = await service.from(confirmations).upsert(row, { onConflict: 'agent_call_id', ignoreDuplicates: true }).select('id');
	if (error) throw error;
	return (data ?? []).length > 0;
}

/** Records that the confirmation for the call reached the caller's phone company. */
export async function markClientConfirmationSent(service: SupabaseClient, agentCallId: string): Promise<void> {
	const { error } = await service.from(confirmations).update({ is_sent: true }).eq('agent_call_id', agentCallId);
	if (error) throw error;
}
