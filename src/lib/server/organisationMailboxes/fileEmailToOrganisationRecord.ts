import type { SupabaseClient } from '@supabase/supabase-js';
import { fileEmailAgainst, type FilingOutcome } from '$lib/server/filedEmails/fileEmail';
import { organisationRecordKinds, type OrganisationRecordKind } from '$lib/data/organisationEmailRecords';
import type { EmailDetails, FilingTargetKind } from '$lib/data/filedEmailRules';

/** Where each kind of the organisation's records is kept, the column that names its organisation, and what a filing under it is. */
const recordHomes: Record<OrganisationRecordKind, { table: string; organisationColumn: string; target: FilingTargetKind }> = {
	customer: { table: 'books_customers', organisationColumn: 'organisation_id', target: 'customer' },
	supplier: { table: 'books_suppliers', organisationColumn: 'organisation_id', target: 'supplier' },
	lead: { table: 'clients', organisationColumn: 'kept_by_organisation_id', target: 'client' }
};

/** An email to file under one of an organisation's own records. */
export type OrganisationFiling = { organisationId: string; kind: OrganisationRecordKind; recordId: string; email: EmailDetails };

/** The filing and the record's name, or null when the organisation holds no such record. */
export async function fileEmailToOrganisationRecord(
	supabase: SupabaseClient,
	filing: OrganisationFiling,
	filedByAccountId: string
): Promise<{ recordName: string; outcome: FilingOutcome } | null> {
	const recordName = await findRecordName(supabase, filing);
	if (recordName === null) return null;
	const target = { kind: recordHomes[filing.kind].target, id: filing.recordId };
	const emailFiling = { ...filing.email, personId: null, target, organisationId: filing.organisationId };
	const outcome = await fileEmailAgainst(supabase, emailFiling, filedByAccountId);
	return { recordName, outcome };
}

async function findRecordName(supabase: SupabaseClient, filing: OrganisationFiling): Promise<string | null> {
	const home = recordHomes[filing.kind];
	const { data, error } = await supabase
		.from(home.table)
		.select('name')
		.eq('id', filing.recordId)
		.eq(home.organisationColumn, filing.organisationId)
		.maybeSingle();
	if (error) throw error;
	return (data as { name: string } | null)?.name ?? null;
}

export function isOrganisationRecordKind(candidate: string): candidate is OrganisationRecordKind {
	return Object.values(organisationRecordKinds).some((kind) => kind === candidate);
}
