import type { SupabaseClient } from '@supabase/supabase-js';
import { monthOfDay } from '$lib/data/books/monthKey';
import { peopleOffOn } from '$lib/data/morningBrief/peopleOffOn';
import type { BriefPersonOff } from '$lib/data/morningBrief/morningBrief';
import { readTeamCalendar } from '$lib/server/staff/absence/readTeamCalendar';
import type { StaffKeeper } from '$lib/server/staff/staffRegisterView';

/** Who on the register is off today, from approved holiday and recorded absence alike, as the team calendar shows it. */
export async function readPeopleOffToday(supabase: SupabaseClient, keeper: StaffKeeper, today: string): Promise<BriefPersonOff[]> {
	const calendar = await readTeamCalendar(supabase, keeper, monthOfDay(today));
	return peopleOffOn(calendar, today);
}
