import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { defaultLeaveSettings, type LeaveSettings } from '$lib/data/staff/leave/leaveSettings';
import { allowanceColumns, decisionColumns, leaveSettingsColumns, leaveTables, requestColumns } from './leaveStorage';
import { parseAllowanceOverride, parseLeaveRequest, parseLeaveSettings } from './leaveRecords';
import type { AllowanceOverride } from '$lib/data/staff/leave/leaveBalance';
import type { LeaveRequest } from '$lib/data/staff/leave/leaveRequest';

type Row = Record<string, unknown>;

/** How the organisation counts holiday: the latest settings saved, or the defaults until a director saves some. */
export async function readLeaveSettings(supabase: SupabaseClient, organisationId: string): Promise<LeaveSettings> {
	const { data, error } = await supabase
		.from(leaveTables.settings)
		.select(leaveSettingsColumns)
		.eq('organisation_id', organisationId)
		.order('set_at', { ascending: false })
		.limit(1);
	if (isSchemaNotYetMigrated(error)) return defaultLeaveSettings;
	if (error) throw error;
	const rows = data as unknown as Row[];
	if (rows.length === 0) return defaultLeaveSettings;
	return parseLeaveSettings(rows[0]);
}

/** A person's own allowances set by a director, newest first. */
export async function readAllowanceOverrides(supabase: SupabaseClient, staffMemberId: string): Promise<AllowanceOverride[]> {
	const { data, error } = await supabase
		.from(leaveTables.allowances)
		.select(allowanceColumns)
		.eq('staff_member_id', staffMemberId)
		.order('set_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as unknown as Row[]).map(parseAllowanceOverride);
}

/** Every request of the people named, each with where it stands, earliest first. */
export async function readLeaveRequests(supabase: SupabaseClient, staffMemberIds: string[]): Promise<LeaveRequest[]> {
	if (staffMemberIds.length === 0) return [];
	const { data, error } = await supabase
		.from(leaveTables.requests)
		.select(requestColumns)
		.in('staff_member_id', staffMemberIds)
		.order('first_day', { ascending: true });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const rows = data as unknown as Row[];
	const decisions = await latestDecisionsOf(
		supabase,
		rows.map((row) => String(row.id))
	);
	return rows.map((row) => parseLeaveRequest(row, decisions.get(String(row.id))));
}

async function latestDecisionsOf(supabase: SupabaseClient, requestIds: string[]): Promise<Map<string, Row>> {
	const latest = new Map<string, Row>();
	if (requestIds.length === 0) return latest;
	const { data, error } = await supabase
		.from(leaveTables.decisions)
		.select(decisionColumns)
		.in('leave_request_id', requestIds)
		.order('decided_at', { ascending: false });
	if (error) throw error;
	for (const row of data as unknown as Row[]) {
		const requestId = String(row.leave_request_id);
		if (!latest.has(requestId)) latest.set(requestId, row);
	}
	return latest;
}
