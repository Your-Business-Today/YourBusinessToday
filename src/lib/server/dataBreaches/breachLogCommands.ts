import { validateBreachCorrection, validateBreachDecision, validateDataBreach } from '$lib/data/dataBreaches/validateDataBreach';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { findBreachRecord } from './keptDataBreaches';
import { keepBreach, keepCorrection, keepDecision } from './keepBreachLogRows';
import type { BreachWriter } from '$lib/data/dataBreaches/dataBreach';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who writes to an organisation's breach log. */
export type BreachLogKeeper = { organisationId: string; accountId: string };

/** The row a command kept, by the breach it is on. */
export type KeptOnBreach = { breachId: string };

export const unknownBreach = "No breach on this organisation's log has that id. list_data_breaches lists each with its id.";
export const staffWriterName = 'Your Business Today staff';

/** The keeper by name as the organisation knows them; staff who reach it without being on it are named as staff. */
async function writerOf(supabase: SupabaseClient, keeper: BreachLogKeeper): Promise<BreachWriter> {
	const members = await getMembersOfOrganisation(supabase, keeper.organisationId);
	const member = members.find((candidate) => candidate.id === keeper.accountId);
	return { accountId: keeper.accountId, name: member?.name ?? staffWriterName };
}

/** Records a breach as told: when it was found, what happened and who is affected. */
export async function recordDataBreach(supabase: SupabaseClient, keeper: BreachLogKeeper, input: Record<string, unknown>, now: Date): Promise<KeptOnBreach | string> {
	const breach = validateDataBreach(input, now);
	if (typeof breach === 'string') return breach;
	return { breachId: await keepBreach(supabase, keeper.organisationId, breach, await writerOf(supabase, keeper)) };
}

/** Adds a correction to a breach: the record itself is never rewritten. */
export async function addBreachCorrection(supabase: SupabaseClient, keeper: BreachLogKeeper, breachId: string, input: Record<string, unknown>): Promise<KeptOnBreach | string> {
	const record = await findBreachRecord(supabase, keeper.organisationId, breachId);
	if (record === null) return unknownBreach;
	const corrected = validateBreachCorrection(input);
	if (typeof corrected === 'string') return corrected;
	await keepCorrection(supabase, keeper.organisationId, breachId, corrected.correction, await writerOf(supabase, keeper));
	return { breachId };
}

/** Keeps the decision to tell the ICO or not, with its reason; a later decision stands over an earlier one, which is kept. */
export async function decideBreachReport(supabase: SupabaseClient, keeper: BreachLogKeeper, breachId: string, input: Record<string, unknown>, now: Date): Promise<KeptOnBreach | string> {
	const record = await findBreachRecord(supabase, keeper.organisationId, breachId);
	if (record === null) return unknownBreach;
	const decision = validateBreachDecision(input, record.foundAt, now);
	if (typeof decision === 'string') return decision;
	await keepDecision(supabase, keeper.organisationId, breachId, decision, await writerOf(supabase, keeper));
	return { breachId };
}
