import { readText } from '../actionTypes';
import { ukToday } from '$lib/data/ukClock';
import { validateIsoDate } from '$lib/data/books/isoDate';
import { monthOfDay, validateMonthKey } from '$lib/data/books/monthKey';
import { staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { openStaffRegister, findReadableStaffMember } from '$lib/server/staff/staffRegisterView';
import { readPersonAbsence } from '$lib/server/staff/absence/readPersonAbsence';
import { readTeamCalendar } from '$lib/server/staff/absence/readTeamCalendar';
import { readAbsenceSummaries } from '$lib/server/staff/absence/readAbsenceSummaries';
import { recordAbsence } from '$lib/server/staff/absence/recordAbsence';
import { removeAbsence } from '$lib/server/staff/absence/removeAbsence';
import { describeAbsenceSummaries, describePersonAbsence, describeTeamCalendar } from './describeAbsence';
import { keeperOf } from './staffRuns';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import type { LeaveKeeping } from '$lib/server/staff/leave/leaveKeeping';

type Input = Record<string, unknown>;

const answerOf = (keeping: LeaveKeeping) => (keeping.isKept ? keeping.message : keeping.refusal);
const notADirector = 'Only a sitting director reads the absence of everyone on the register.';

const givenOr = (input: Input, field: string, otherwise: string) => {
	const value = input[field];
	return value === undefined || value === '' ? otherwise : value;
};

export async function showPersonAbsence(caller: McpCaller, input: Input, organisation: Organisation) {
	const day = givenOr(input, 'day', ukToday());
	const dayRefusal = validateIsoDate('day', day);
	if (dayRefusal !== null) return dayRefusal;
	const keeper = keeperOf(caller, organisation);
	const staffMemberId = readText(input, 'staffMemberId');
	const member = findReadableStaffMember(await openStaffRegister(caller.supabase, keeper), staffMemberId);
	const absence = await readPersonAbsence(caller.supabase, keeper, staffMemberId, String(day));
	if (member === null || absence === null) return staffRecordRefusals.noSuchPerson;
	return describePersonAbsence(member, absence);
}

export async function showTeamCalendar(caller: McpCaller, input: Input, organisation: Organisation) {
	const month = givenOr(input, 'month', monthOfDay(ukToday()));
	const monthRefusal = validateMonthKey('month', month);
	if (monthRefusal !== null) return monthRefusal;
	return describeTeamCalendar(await readTeamCalendar(caller.supabase, keeperOf(caller, organisation), String(month)));
}

export async function showAbsenceSummaries(caller: McpCaller, input: Input, organisation: Organisation) {
	const day = givenOr(input, 'day', ukToday());
	const dayRefusal = validateIsoDate('day', day);
	if (dayRefusal !== null) return dayRefusal;
	const summaries = await readAbsenceSummaries(caller.supabase, keeperOf(caller, organisation), String(day));
	if (summaries === null) return notADirector;
	return describeAbsenceSummaries(summaries);
}

export async function keepAbsence(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await recordAbsence(caller.supabase, keeperOf(caller, organisation), readText(input, 'staffMemberId'), input));
}

export async function takeOffAbsence(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await removeAbsence(caller.supabase, keeperOf(caller, organisation), input));
}
