import { isRenewed } from '$lib/data/renewalsRegister/renewalStanding';
import { renewalRefusal, renewedAlready, validateRenewal } from '$lib/data/renewalsRegister/validateRenewal';
import { findRenewalEntries } from './keptRenewalEntries';
import { keepRenewal } from './keptRenewals';
import { settleRenewalEntry } from './settleRenewalEntry';
import { unknownEntry, type RegisterKeeper, type SavedEntry } from './saveRenewalEntry';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Adds the row that replaces one on the register: the same thing, whose it is, a later expiry, and its owner and document. */
export async function renewRegisterEntry(supabase: SupabaseClient, keeper: RegisterKeeper, input: Record<string, unknown>): Promise<SavedEntry | string> {
	const renewal = validateRenewal(input);
	if (typeof renewal === 'string') return renewal;
	const entries = await findRenewalEntries(supabase, keeper.organisationId);
	const renewed = entries.find((entry) => entry.id === renewal.entryId);
	if (renewed === undefined) return unknownEntry;
	const refusal = renewalRefusal({ ...renewed, isRenewed: isRenewed(renewed, entries) }, renewal.expiresOn);
	if (refusal !== '') return refusal;
	const owner = renewal.owner === '' ? (renewed.ownerAccountId ?? '') : renewal.owner;
	const { kind, title, holder, supplierName } = renewed;
	const fields = await settleRenewalEntry(supabase, keeper.organisationId, { kind, title, holder, supplierName, expiresOn: renewal.expiresOn, owner, documentId: renewal.documentId });
	if (typeof fields === 'string') return fields;
	const entryId = await keepRenewal(supabase, keeper.organisationId, renewed.id, fields, keeper.accountId);
	if (entryId === null) return renewedAlready;
	return { entryId };
}
