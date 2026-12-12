import type { SupabaseClient } from '@supabase/supabase-js';
import { readStaffRegister } from './readStaffRegister';
import { staffReaderFor } from './staffReader';
import { readableStaff, type StaffReader } from '$lib/data/staff/staffReach';
import type { StaffMember } from '$lib/data/staff/staffDetails';

/** Someone working on an organisation's register: the organisation, and their login. */
export type StaffKeeper = { organisationId: string; accountId: string };

/** The register as one reader sees it: the whole of it, for the checks, and the people they may read. */
export type StaffRegisterView = {
	reader: StaffReader;
	isDirector: boolean;
	register: StaffMember[];
	readable: StaffMember[];
};

export async function openStaffRegister(supabase: SupabaseClient, keeper: StaffKeeper): Promise<StaffRegisterView> {
	const reader = await staffReaderFor(supabase, keeper.organisationId, keeper.accountId);
	const register = await readStaffRegister(supabase, keeper.organisationId);
	return {
		reader,
		isDirector: reader.isDirector,
		register,
		readable: readableStaff(reader, register)
	};
}

/** The person of that id, when the reader may read them; null for anyone else, so nothing shows they are there. */
export function findReadableStaffMember(view: StaffRegisterView, staffMemberId: string): StaffMember | null {
	return view.readable.find((member) => member.id === staffMemberId) ?? null;
}
