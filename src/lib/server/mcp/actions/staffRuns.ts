import { readText } from '../actionTypes';
import { staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { personAdded, recordSaved } from '$lib/components/staff/staffWords';
import { openStaffRegister, type StaffKeeper } from '$lib/server/staff/staffRegisterView';
import { readStaffRecord } from '$lib/server/staff/readStaffRecord';
import { addStaffMember } from '$lib/server/staff/addStaffMember';
import { changeStaffRecord } from '$lib/server/staff/changeStaffRecord';
import { describeStaffList, describeStaffRecord } from './describeStaff';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import type { StaffKeeping } from '$lib/server/staff/staffKeeping';

type Input = Record<string, unknown>;

export const keeperOf = (caller: McpCaller, organisation: Organisation): StaffKeeper => ({
	organisationId: organisation.id,
	accountId: caller.accountId
});

const keepingAnswer = (keeping: StaffKeeping, done: string) => (keeping.isKept ? `${done} (id: ${keeping.staffMemberId}).` : keeping.refusal);

export async function listStaff(caller: McpCaller, _input: Input, organisation: Organisation) {
	const view = await openStaffRegister(caller.supabase, keeperOf(caller, organisation));
	return describeStaffList(organisation.name, view.readable);
}

export async function showStaffRecord(caller: McpCaller, input: Input, organisation: Organisation) {
	const record = await readStaffRecord(caller.supabase, keeperOf(caller, organisation), readText(input, 'staffMemberId'));
	if (record === null) return staffRecordRefusals.noSuchPerson;
	return describeStaffRecord(record.member, record.documents, record.history);
}

export async function addToRegister(caller: McpCaller, input: Input, organisation: Organisation) {
	return keepingAnswer(await addStaffMember(caller.supabase, keeperOf(caller, organisation), input), personAdded);
}

export async function saveStaffRecord(caller: McpCaller, input: Input, organisation: Organisation) {
	const keeping = await changeStaffRecord(caller.supabase, keeperOf(caller, organisation), readText(input, 'staffMemberId'), input);
	return keepingAnswer(keeping, recordSaved);
}

