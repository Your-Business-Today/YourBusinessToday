import type { SupabaseClient } from '@supabase/supabase-js';
import { validateLeaveSettings } from '$lib/data/staff/leave/validateLeave';
import { leaveRefusals } from '$lib/data/staff/leave/leaveRefusals';
import { settingsSaved } from '$lib/components/staff/leaveWords';
import { staffReaderFor } from '../staffReader';
import { leaveSettingsRow } from './leaveRecords';
import { leaveTables } from './leaveStorage';
import { keptLeave, refusedLeave, type LeaveKeeping } from './leaveKeeping';
import type { StaffKeeper } from '../staffRegisterView';

/** A director saves how the organisation counts holiday, kept as a new row so the history stays. */
export async function saveLeaveSettings(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<LeaveKeeping> {
	const reader = await staffReaderFor(supabase, keeper.organisationId, keeper.accountId);
	if (!reader.isDirector) return refusedLeave(leaveRefusals.notADirector);
	const settings = validateLeaveSettings(input);
	if (typeof settings === 'string') return refusedLeave(settings);
	const { error } = await supabase.from(leaveTables.settings).insert(leaveSettingsRow(keeper.organisationId, settings, keeper.accountId));
	if (error) throw error;
	return keptLeave(settingsSaved);
}
