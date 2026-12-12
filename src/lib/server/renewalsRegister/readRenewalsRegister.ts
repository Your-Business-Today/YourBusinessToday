import { documentOwnerKinds } from '$lib/projectDocuments/documentOwner';
import { readDocumentsKeptFor } from '$lib/server/projectDocuments/findProjectDocuments';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { findRenewalEntries } from './keptRenewalEntries';
import type { RegisterChoice, RegisterRow, RenewalEntry } from '$lib/data/renewalsRegister/renewalEntry';
import type { SupabaseClient } from '@supabase/supabase-js';

export type { RegisterChoice };

/** The register with the people who can own a row and the documents that can evidence one. */
export type RenewalsRegister = { rows: RegisterRow[]; people: RegisterChoice[]; documents: RegisterChoice[] };

export const noOwnerName = 'Nobody: they left the organisation';

/** The organisation's register, soonest to expire first, each row with its owner's name and its document's title. */
export async function readRenewalsRegister(supabase: SupabaseClient, organisationId: string): Promise<RenewalsRegister> {
	const owner = { kind: documentOwnerKinds.organisation, id: organisationId };
	const [entries, members, kept] = await Promise.all([
		findRenewalEntries(supabase, organisationId),
		getMembersOfOrganisation(supabase, organisationId),
		readDocumentsKeptFor(supabase, owner)
	]);
	const people = members.map((member) => ({ id: member.id, label: member.name }));
	const documents = kept.map((document) => ({ id: document.id, label: document.title }));
	return { rows: entries.map((entry) => rowOf(entry, people, documents)), people, documents };
}

function labelOf(choices: RegisterChoice[], id: string | null, missing: string): string {
	const choice = choices.find((candidate) => candidate.id === id);
	return choice?.label ?? missing;
}

function rowOf(entry: RenewalEntry, people: RegisterChoice[], documents: RegisterChoice[]): RegisterRow {
	return { ...entry, ownerName: labelOf(people, entry.ownerAccountId, noOwnerName), documentTitle: labelOf(documents, entry.documentId, '') };
}
