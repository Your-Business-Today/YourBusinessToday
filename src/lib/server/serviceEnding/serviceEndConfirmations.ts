import type { SupabaseClient } from '@supabase/supabase-js';
import { serviceEndConfirmationStates, type ServiceEndConfirmation } from '$lib/data/serviceEnding/serviceEndConfirmation';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { confirmationColumns, parseConfirmationRow, serviceEndTables, type ConfirmationRow } from './serviceEndConfirmationRecord';

/** One confirmation by its id, or null when none has it. */
export async function readServiceEndConfirmation(service: SupabaseClient, confirmationId: string): Promise<ServiceEndConfirmation | null> {
	const { data, error } = await service.from(serviceEndTables.confirmations).select(confirmationColumns).eq('id', confirmationId).maybeSingle();
	if (error !== null) throw error;
	if (data === null) return null;
	return parseConfirmationRow(data as unknown as ConfirmationRow);
}

/** Every confirmation of one organisation, the latest recorded first; none while the migration has not run. */
export async function readServiceEndConfirmationsOf(service: SupabaseClient, organisationId: string): Promise<ServiceEndConfirmation[]> {
	const query = service.from(serviceEndTables.confirmations).select(confirmationColumns).eq('organisation_id', organisationId);
	return readRows(await query.order('recorded_at', { ascending: false }));
}

/** Every confirmation still waiting, held or drafted, across every organisation, the oldest first. */
export async function findConfirmationsWaiting(service: SupabaseClient): Promise<ServiceEndConfirmation[]> {
	const waiting = [serviceEndConfirmationStates.held, serviceEndConfirmationStates.drafted];
	const query = service.from(serviceEndTables.confirmations).select(confirmationColumns).in('state', waiting);
	return readRows(await query.order('recorded_at', { ascending: true }));
}

/** Every confirmation sent to its client, across every organisation, the oldest first: the exits under way. */
export async function findConfirmationsSent(service: SupabaseClient): Promise<ServiceEndConfirmation[]> {
	const query = service.from(serviceEndTables.confirmations).select(confirmationColumns).eq('state', serviceEndConfirmationStates.sent);
	return readRows(await query.order('recorded_at', { ascending: true }));
}

function readRows({ data, error }: { data: unknown; error: { code?: string; message?: string } | null }): ServiceEndConfirmation[] {
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return ((data ?? []) as ConfirmationRow[]).map(parseConfirmationRow);
}
