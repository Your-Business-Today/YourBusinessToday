import { validateTaxRegistrations } from '$lib/data/companyDeadlines/validateTaxRegistrations';
import { keepTaxRegistrations } from './keptTaxRegistrations';
import type { TaxRegistrations } from '$lib/data/companyDeadlines/taxRegistrations';
import type { SupabaseClient } from '@supabase/supabase-js';

export type RegistrationsKeeper = { organisationId: string; accountId: string };

/** Checks what the company is registered for against the choices its column holds, then keeps it; a refusal names the field. */
export async function saveTaxRegistrations(supabase: SupabaseClient, keeper: RegistrationsKeeper, input: Record<string, unknown>): Promise<TaxRegistrations | string> {
	const registrations = validateTaxRegistrations(input);
	if (typeof registrations === 'string') return registrations;
	await keepTaxRegistrations(supabase, keeper.organisationId, registrations, keeper.accountId);
	return registrations;
}
