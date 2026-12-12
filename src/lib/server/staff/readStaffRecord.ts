import type { SupabaseClient } from '@supabase/supabase-js';
import { findReadableStaffMember, openStaffRegister, type StaffKeeper } from './staffRegisterView';
import { readStaffDocuments } from './readStaffDocuments';
import { readStaffHistory } from './readStaffHistory';
import type { StaffMember, StaffRecordVersion } from '$lib/data/staff/staffDetails';
import type { StaffDocument } from '$lib/data/staff/staffDocument';
import type { StaffRegisterView } from './staffRegisterView';

/** One person's record as a reader may see it: as it stands, its documents, its history and the register around it. */
export type StaffRecordView = {
	member: StaffMember;
	documents: StaffDocument[];
	history: StaffRecordVersion[];
	register: StaffRegisterView;
};

/** The record of that id, for someone who may read it; null for anyone else, so nothing shows the person is there. */
export async function readStaffRecord(supabase: SupabaseClient, keeper: StaffKeeper, staffMemberId: string): Promise<StaffRecordView | null> {
	const register = await openStaffRegister(supabase, keeper);
	const member = findReadableStaffMember(register, staffMemberId);
	if (member === null) return null;
	const documents = await readStaffDocuments(supabase, member.id);
	const history = await readStaffHistory(supabase, member);
	return { member, documents, history, register };
}
