import type { SupabaseClient } from '@supabase/supabase-js';
import { isUuid } from '$lib/data/isUuid';
import { payslipRefusals } from '$lib/data/staff/payslips/payslipRefusals';
import { readStaffDocuments } from '../readStaffDocuments';
import { openPayslips } from './payslipReader';
import { readPayslipsOf } from './readPayslips';
import type { StaffKeeper } from '../staffRegisterView';
import type { StaffDocument } from '$lib/data/staff/staffDocument';
import type { StaffMember } from '$lib/data/staff/staffDetails';
import type { Payslip } from '$lib/data/staff/payslips/payslip';

/** A person's payslips and their P60s and P45s, as the reader sees them. */
export type PersonPayslips = {
	member: StaffMember;
	payslips: Payslip[];
	taxForms: StaffDocument[];
	canKeepFiles: boolean;
	isOwn: boolean;
};

/** One payslip, and whose it is. */
export type OnePayslip = { member: StaffMember; payslip: Payslip; isDirector: boolean };

const taxFormKinds = new Set(['p60', 'p45']);

/** The person's payslips, latest first, with their P60s and P45s from the register; else why not. */
export async function readPersonPayslips(supabase: SupabaseClient, keeper: StaffKeeper, staffMemberId: unknown): Promise<PersonPayslips | string> {
	const reading = await openPayslips(supabase, keeper, staffMemberId);
	if (typeof reading === 'string') return reading;
	const { view, member } = reading;
	const [payslips, documents] = await Promise.all([
		readPayslipsOf(supabase, keeper.organisationId, member.id),
		readStaffDocuments(supabase, member.id)
	]);
	return {
		member,
		payslips,
		taxForms: documents.filter((document) => taxFormKinds.has(document.kind)),
		canKeepFiles: view.isDirector,
		isOwn: member.accountId === keeper.accountId
	};
}

/** One payslip of the person, their own when none is named, for the period given; else why not. */
export async function findPayslip(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<OnePayslip | string> {
	const { payPeriodId, staffMemberId } = input;
	const isPeriodId = typeof payPeriodId === 'string' && isUuid(payPeriodId);
	if (!isPeriodId) return payslipRefusals.payPeriodId;
	const reading = await openPayslips(supabase, keeper, staffMemberId);
	if (typeof reading === 'string') return reading;
	const { view, member } = reading;
	const payslips = await readPayslipsOf(supabase, keeper.organisationId, member.id);
	const payslip = payslips.find((candidate) => candidate.payPeriodId === payPeriodId);
	if (payslip === undefined) return payslipRefusals.noSuchPayslip;
	return { member, payslip, isDirector: view.isDirector };
}
