import { validateRenewalEntry } from '$lib/data/renewalsRegister/validateRenewalEntry';
import { findRenewalEntry, keepRenewalEntry, keepRenewalEntryChanges } from './keptRenewalEntries';
import { settleRenewalEntry } from './settleRenewalEntry';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who keeps a row, for which organisation. */
export type RegisterKeeper = { organisationId: string; accountId: string };

/** The row a save kept, by its id. */
export type SavedEntry = { entryId: string };

export const unknownEntry = 'No row of this organisation’s register has that id. read_renewals_register lists each with its id.';

/** Checks a new row against its columns, finds its owner and document, then keeps it and gives its id; a refusal names the field. */
export async function addRenewalEntry(supabase: SupabaseClient, keeper: RegisterKeeper, input: Record<string, unknown>): Promise<SavedEntry | string> {
	const draft = validateRenewalEntry(input);
	if (typeof draft === 'string') return draft;
	const fields = await settleRenewalEntry(supabase, keeper.organisationId, draft);
	if (typeof fields === 'string') return fields;
	return { entryId: await keepRenewalEntry(supabase, keeper.organisationId, fields, keeper.accountId) };
}

/** Corrects a row already on the register, checked the same way as a new one. */
export async function changeRenewalEntry(supabase: SupabaseClient, keeper: RegisterKeeper, entryId: string, input: Record<string, unknown>): Promise<SavedEntry | string> {
	const entry = await findRenewalEntry(supabase, keeper.organisationId, entryId);
	if (entry === null) return unknownEntry;
	const draft = validateRenewalEntry(input);
	if (typeof draft === 'string') return draft;
	const fields = await settleRenewalEntry(supabase, keeper.organisationId, draft);
	if (typeof fields === 'string') return fields;
	await keepRenewalEntryChanges(supabase, keeper.organisationId, entryId, fields);
	return { entryId };
}
