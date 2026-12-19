import type { SupabaseClient } from '@supabase/supabase-js';
import { documentOwnerKinds, type DocumentOwner } from '$lib/projectDocuments/documentOwner';
import { companySendingRefusal } from '$lib/server/companyMail/sending/sendFromCompanyAddress';

/** The company a signing request is sent for, as its email names it. */
export type SigningOrganisation = { id: string; name: string };

async function organisationOfProject(supabase: SupabaseClient, projectId: string): Promise<string | null> {
	const { data, error } = await supabase.from('projects').select('organisation_id').eq('id', projectId).maybeSingle();
	if (error !== null) throw error;
	return (data as { organisation_id: string | null } | null)?.organisation_id ?? null;
}

async function organisationIdOf(supabase: SupabaseClient, owner: DocumentOwner): Promise<string | null> {
	if (owner.kind === documentOwnerKinds.organisation) return owner.id;
	return organisationOfProject(supabase, owner.id);
}

/** The organisation that owns the document, or the one its product belongs to; null for a product that belongs to none. */
export async function signingOrganisationOf(supabase: SupabaseClient, owner: DocumentOwner): Promise<SigningOrganisation | null> {
	const organisationId = await organisationIdOf(supabase, owner);
	if (organisationId === null) return null;
	const { data, error } = await supabase.from('organisations').select('id, name').eq('id', organisationId).maybeSingle();
	if (error !== null) throw error;
	return (data as SigningOrganisation | null) ?? null;
}

/** Why the company whose document it is cannot send a link today, said before anything is kept, or null when it can. */
export async function signingSendingRefusal(supabase: SupabaseClient, owner: DocumentOwner): Promise<string | null> {
	const organisation = await signingOrganisationOf(supabase, owner);
	if (organisation === null) return null;
	return companySendingRefusal(supabase, organisation.id);
}
