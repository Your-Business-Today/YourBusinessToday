import { keeperOf } from './staffRuns';
import { describePayAccounts } from './describePayAccounts';
import { readPayAccountChoices } from '$lib/server/staff/payBooks/readPayAccountChoices';
import { choosePayAccounts } from '$lib/server/staff/payBooks/choosePayAccounts';
import { postPayJournal } from '$lib/server/staff/payBooks/postPayJournal';
import { openPayRegister } from '$lib/server/staff/pay/payReach';
import { payRefusals } from '$lib/data/staff/pay/payRefusals';
import type { LeaveKeeping } from '$lib/server/staff/leave/leaveKeeping';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

type Input = Record<string, unknown>;

const answerOf = (keeping: LeaveKeeping) => (keeping.isKept ? keeping.message : keeping.refusal);

export async function showPayAccounts(caller: McpCaller, _input: Input, organisation: Organisation) {
	const view = await openPayRegister(caller.supabase, keeperOf(caller, organisation));
	if (view === null) return payRefusals.notADirector;
	return describePayAccounts(await readPayAccountChoices(caller.supabase, organisation.id));
}

export async function keepPayAccounts(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await choosePayAccounts(caller.supabase, keeperOf(caller, organisation), input));
}

export async function postPayToBooks(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await postPayJournal(caller.supabase, keeperOf(caller, organisation), input));
}
