import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { parseStaffMember, staffMemberColumns, staffVersionColumns } from './staffMemberRecord';
import { staffTables } from './staffStorage';
import type { StaffMember } from '$lib/data/staff/staffDetails';

type Row = Record<string, unknown>;

/** Everyone on an organisation's register, each with their record as last saved, by name; none until 0353 has run. */
export async function readStaffRegister(supabase: SupabaseClient, organisationId: string): Promise<StaffMember[]> {
	const { data, error } = await supabase.from(staffTables.members).select(staffMemberColumns).eq('organisation_id', organisationId);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const memberRows = data as unknown as Row[];
	const latest = await latestVersionsOf(
		supabase,
		memberRows.map((row) => String(row.id))
	);
	const kept = memberRows.filter((row) => latest.has(String(row.id)));
	const register = kept.map((row) => parseStaffMember(row, latest.get(String(row.id)) as Row));
	return register.sort((first, second) => first.fullName.localeCompare(second.fullName));
}

/** Every saved version of the records, newest first. */
export async function readStaffVersions(supabase: SupabaseClient, staffMemberIds: string[]): Promise<Row[]> {
	if (staffMemberIds.length === 0) return [];
	const { data, error } = await supabase
		.from(staffTables.versions)
		.select(staffVersionColumns)
		.in('staff_member_id', staffMemberIds)
		.order('saved_at', { ascending: false });
	if (error) throw error;
	return data as unknown as Row[];
}

async function latestVersionsOf(supabase: SupabaseClient, staffMemberIds: string[]): Promise<Map<string, Row>> {
	const versions = await readStaffVersions(supabase, staffMemberIds);
	const latest = new Map<string, Row>();
	for (const version of versions) {
		const staffMemberId = String(version.staff_member_id);
		if (!latest.has(staffMemberId)) latest.set(staffMemberId, version);
	}
	return latest;
}
