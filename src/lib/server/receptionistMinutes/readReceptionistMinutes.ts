import type { SupabaseClient } from '@supabase/supabase-js';
import type { MinuteEntry, ReceptionistMinutes } from '$lib/data/receptionistMinutes/receptionistMinutes';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import { isSchemaNotYetMigrated } from '$lib/server/schema/migrationWaits';
import { findCompanyMinutesLine, shownMinutesLine } from './companyMinutesLine';
import { findMinutesLeft } from './minutesLeft';
import { fromMinuteEntryRow, minuteEntriesTable, minuteEntryColumns, type MinuteEntryRow } from './minuteEntryRecord';

const latestEntriesShown = 100;

async function findLatestEntries(service: SupabaseClient, organisationId: string): Promise<MinuteEntry[]> {
	const { data, error } = await service
		.from(minuteEntriesTable)
		.select(minuteEntryColumns)
		.eq('organisation_id', organisationId)
		.order('recorded_at', { ascending: false })
		.limit(latestEntriesShown);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data as unknown as MinuteEntryRow[]).map(fromMinuteEntryRow);
}

async function hasPhoneLine(service: SupabaseClient, organisationId: string): Promise<boolean> {
	const { count, error } = await service.from('phone_lines').select('id', { count: 'exact', head: true }).eq('organisation_id', organisationId);
	if (error !== null) throw error;
	return (count ?? 0) > 0;
}

/**
 * A company's receptionist minutes: what it holds, the line of its billing schedule that buys them and its latest
 * entries, newest first; or null for a company with no phone line that has never bought a minute. Read with the
 * service key, so call it only once the caller has been let in.
 */
export async function readReceptionistMinutes(service: SupabaseClient, organisation: Organisation): Promise<ReceptionistMinutes | null> {
	const [minutesLeft, entries, minutesLine, isOnAPhoneLine] = await Promise.all([
		findMinutesLeft(service, organisation.id),
		findLatestEntries(service, organisation.id),
		findCompanyMinutesLine(service, organisation),
		hasPhoneLine(service, organisation.id)
	]);
	const hasMinutes = isOnAPhoneLine || minutesLine !== null || entries.length > 0;
	if (!hasMinutes) return null;
	return { organisationName: organisation.name, minutesLeft, minutesLine: shownMinutesLine(minutesLine), entries };
}
