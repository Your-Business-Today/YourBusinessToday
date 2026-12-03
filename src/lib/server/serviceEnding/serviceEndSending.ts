import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { serviceEndTables } from './serviceEndConfirmationRecord';

/** Whether the daily run sends drafted confirmations by itself, and who last moved the switch. */
export type ServiceEndSendingSwitch = { isAutomatic: boolean; switchedBy: string | null; switchedAt: string | null };

const switchedOff: ServiceEndSendingSwitch = { isAutomatic: false, switchedBy: null, switchedAt: null };

export async function readServiceEndSendingSwitch(service: SupabaseClient): Promise<ServiceEndSendingSwitch> {
	const { data, error } = await service.from(serviceEndTables.sending).select('is_automatic, switched_by, switched_at').maybeSingle();
	if (isSchemaNotYetMigrated(error)) return switchedOff;
	if (error !== null) throw error;
	if (data === null) return switchedOff;
	return { isAutomatic: data.is_automatic === true, switchedBy: data.switched_by ?? null, switchedAt: data.switched_at ?? null };
}

/** Moves the switch, as the service: the caller has checked that staff asked. */
export async function writeServiceEndSendingSwitch(service: SupabaseClient, isAutomatic: boolean, switchedBy: string): Promise<void> {
	const row = { is_the_one_row: true, is_automatic: isAutomatic, switched_by: switchedBy, switched_at: new Date().toISOString() };
	const { error } = await service.from(serviceEndTables.sending).upsert(row, { onConflict: 'is_the_one_row' });
	if (error !== null) throw error;
}
