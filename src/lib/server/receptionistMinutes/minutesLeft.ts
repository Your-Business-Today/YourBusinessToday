import type { SupabaseClient } from '@supabase/supabase-js';
import { isWaitingOnMigration } from '$lib/server/schema/migrationWaits';

const minutesLeftStep = 'receptionist_minutes_left';

const noMinutes = 0;

/**
 * The receptionist minutes the company holds: every minute bought or topped up, less every minute its calls took.
 * None until migration 0508 has run, as nothing could have been bought before it.
 */
export async function findMinutesLeft(service: SupabaseClient, organisationId: string): Promise<number> {
	const { data, error } = await service.rpc(minutesLeftStep, { target_organisation_id: organisationId });
	if (await isWaitingOnMigration(error, 'findMinutesLeft')) return noMinutes;
	if (error !== null) throw error;
	return Number(data ?? noMinutes);
}
