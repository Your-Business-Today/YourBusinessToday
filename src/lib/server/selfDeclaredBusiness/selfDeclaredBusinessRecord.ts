import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Why a business could not be opened, in a sentence for the person. */
export type OpeningRefused = { refusal: string };

export const selfDeclaredBusinessesTable = 'self_declared_businesses';

/** An account's own business, opened by itself: the organisation, the company it named, and whether staff have linked it yet. */
export type SelfDeclaredBusiness = { accountId: string; organisationId: string; companyNumber: string; companyName: string; isLinked: boolean };

const columns = 'account_id, organisation_id, company_number, company_name, linked_at';

function businessOf(row: Record<string, unknown> | null): SelfDeclaredBusiness | null {
	if (row === null) return null;
	return {
		accountId: row.account_id as string,
		organisationId: row.organisation_id as string,
		companyNumber: row.company_number as string,
		companyName: row.company_name as string,
		isLinked: row.linked_at !== null
	};
}

/** The business the account opened for itself, when it has one; null before the table exists, as for an account with none. */
export async function readSelfDeclaredBusiness(supabase: SupabaseClient, accountId: string): Promise<SelfDeclaredBusiness | null> {
	const { data, error } = await supabase.from(selfDeclaredBusinessesTable).select(columns).eq('account_id', accountId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	return businessOf(data);
}

/** The organisation an account is held to: the one it opened for itself, until staff link it. Null for every other account. */
export async function heldOrganisationOf(supabase: SupabaseClient, accountId: string): Promise<string | null> {
	const business = await readSelfDeclaredBusiness(supabase, accountId);
	if (business === null || business.isLinked) return null;
	return business.organisationId;
}

/** The business that opened this organisation for itself, linked or not; null for any organisation staff opened. */
export async function readSelfDeclaredBusinessOf(service: SupabaseClient, organisationId: string): Promise<SelfDeclaredBusiness | null> {
	const { data, error } = await service.from(selfDeclaredBusinessesTable).select(columns).eq('organisation_id', organisationId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	return businessOf(data);
}
