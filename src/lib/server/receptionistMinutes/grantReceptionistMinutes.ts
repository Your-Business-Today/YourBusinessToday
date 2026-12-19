import type { SupabaseClient } from '@supabase/supabase-js';
import { MinuteEntryKinds, validateGrantReason, validateMinutes } from '$lib/data/receptionistMinutes/receptionistMinutes';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import { minuteEntriesTable } from './minuteEntryRecord';

/**
 * Gives the company receptionist minutes free, on the word of Your Business Today staff, with why: nothing is invoiced.
 * Refused by name before anything is written. Answers the minutes given.
 */
export async function grantReceptionistMinutes(
	service: SupabaseClient,
	organisation: Organisation,
	fields: Record<string, unknown>,
	recordedBy: string
): Promise<number> {
	const minutes = validateMinutes('minutes', fields.minutes);
	if (typeof minutes === 'string') throw new BooksRefusal(minutes);
	const given = validateGrantReason(fields.reason);
	if (typeof given === 'string') throw new BooksRefusal(given);
	const entry = { organisation_id: organisation.id, kind: MinuteEntryKinds.granted, minutes, reason: given.reason, recorded_by: recordedBy };
	const { error } = await service.from(minuteEntriesTable).insert(entry);
	if (error !== null) throw error;
	return minutes;
}
