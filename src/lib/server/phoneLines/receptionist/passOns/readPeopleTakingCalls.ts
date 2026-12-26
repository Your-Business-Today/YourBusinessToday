import type { SupabaseClient } from '@supabase/supabase-js';
import { takesCallsAt } from '$lib/data/phoneLines/callHours';
import type { PhoneLine, PutThroughPerson } from '$lib/data/phoneLines/phoneLine';
import { isWaitingOnMigration } from '$lib/server/schema/migrationWaits';
import { putThroughPeopleIn, putThroughWithHoursColumns } from '../../putThroughRow';

/** The people the receptionist on a line may ring at a moment: those whose hours hold it, and nobody on a day the line is closed. */
export async function readPeopleTakingCalls(service: SupabaseClient, line: PhoneLine, moment: Date): Promise<PutThroughPerson[]> {
	const { data, error } = await service.from('phone_line_put_throughs').select(putThroughWithHoursColumns).eq('phone_line_id', line.id);
	if (await isWaitingOnMigration(error, 'readPeopleTakingCalls')) return [];
	if (error) throw error;
	const people = putThroughPeopleIn((data ?? []) as unknown as Record<string, unknown>[]);
	return people.filter(({ callHours }) => takesCallsAt(callHours, line.closures, moment));
}
