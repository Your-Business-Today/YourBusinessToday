import { readText } from '../actionTypes';
import { ukToday } from '$lib/data/ukClock';
import { validateIsoDate } from '$lib/data/books/isoDate';
import { staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { readLeaveSettings } from '$lib/server/staff/leave/readLeave';
import { readPersonLeave } from '$lib/server/staff/leave/readPersonLeave';
import { readLeaveWaiting } from '$lib/server/staff/leave/readLeaveWaiting';
import { saveLeaveSettings } from '$lib/server/staff/leave/saveLeaveSettings';
import { setLeaveAllowance } from '$lib/server/staff/leave/setLeaveAllowance';
import { requestLeave } from '$lib/server/staff/leave/requestLeave';
import { decideLeave } from '$lib/server/staff/leave/decideLeave';
import { withdrawLeave } from '$lib/server/staff/leave/withdrawLeave';
import { cancelLeave } from '$lib/server/staff/leave/cancelLeave';
import { describeLeaveSettings, describeLeaveWaiting, describePersonLeave } from './describeLeave';
import { keeperOf } from './staffRuns';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import type { LeaveKeeping } from '$lib/server/staff/leave/leaveKeeping';

type Input = Record<string, unknown>;

const answerOf = (keeping: LeaveKeeping) => (keeping.isKept ? keeping.message : keeping.refusal);

export async function showLeaveSettings(caller: McpCaller, _input: Input, organisation: Organisation) {
	return describeLeaveSettings(organisation.name, await readLeaveSettings(caller.supabase, organisation.id));
}

export async function keepLeaveSettings(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await saveLeaveSettings(caller.supabase, keeperOf(caller, organisation), input));
}

export async function showPersonLeave(caller: McpCaller, input: Input, organisation: Organisation) {
	const isDayLeftOut = input.day === undefined || input.day === '';
	const day = isDayLeftOut ? ukToday() : input.day;
	const dayRefusal = validateIsoDate('day', day);
	if (dayRefusal !== null) return dayRefusal;
	const leave = await readPersonLeave(caller.supabase, keeperOf(caller, organisation), readText(input, 'staffMemberId'), String(day));
	if (leave === null) return staffRecordRefusals.noSuchPerson;
	return describePersonLeave(leave);
}

export async function keepAllowance(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await setLeaveAllowance(caller.supabase, keeperOf(caller, organisation), readText(input, 'staffMemberId'), input));
}

export async function askForLeave(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await requestLeave(caller.supabase, keeperOf(caller, organisation), readText(input, 'staffMemberId'), input));
}

export async function showLeaveWaiting(caller: McpCaller, _input: Input, organisation: Organisation) {
	return describeLeaveWaiting(await readLeaveWaiting(caller.supabase, keeperOf(caller, organisation)));
}

export async function giveLeaveDecision(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await decideLeave(caller.supabase, keeperOf(caller, organisation), input));
}

export async function takeBackLeave(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await withdrawLeave(caller.supabase, keeperOf(caller, organisation), input));
}

export async function callOffLeave(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await cancelLeave(caller.supabase, keeperOf(caller, organisation), input));
}
