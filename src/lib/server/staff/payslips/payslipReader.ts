import type { SupabaseClient } from '@supabase/supabase-js';
import { isUuid } from '$lib/data/isUuid';
import { canReadPayslips } from '$lib/data/staff/payslips/payslipReaders';
import { payslipRefusals } from '$lib/data/staff/payslips/payslipRefusals';
import { openStaffRegister, type StaffKeeper, type StaffRegisterView } from '../staffRegisterView';
import type { StaffMember } from '$lib/data/staff/staffDetails';

/** Whose payslips are read, and the register they were read from. */
export type PayslipReading = { view: StaffRegisterView; member: StaffMember };

function personNamed(view: StaffRegisterView, staffMemberId: unknown): StaffMember | string {
	const isOwn = staffMemberId === undefined || staffMemberId === '';
	const { register, reader } = view;
	const own = register.find((member) => member.accountId === reader.accountId);
	if (isOwn) return own ?? payslipRefusals.noRecord;
	const isId = typeof staffMemberId === 'string' && isUuid(staffMemberId);
	if (!isId) return payslipRefusals.staffMemberId;
	return register.find((member) => member.id === staffMemberId) ?? payslipRefusals.notYours;
}

/** The person whose payslips are read, their own when none is named, when the reader may read them; else why not. */
export async function openPayslips(supabase: SupabaseClient, keeper: StaffKeeper, staffMemberId: unknown): Promise<PayslipReading | string> {
	const view = await openStaffRegister(supabase, keeper);
	const member = personNamed(view, staffMemberId);
	if (typeof member === 'string') return member;
	if (!canReadPayslips(view.reader, member)) return payslipRefusals.notYours;
	return { view, member };
}
