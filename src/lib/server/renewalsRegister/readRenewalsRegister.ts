import { documentOwnerKinds } from '$lib/projectDocuments/documentOwner';
import { readDocumentsKeptFor } from '$lib/server/projectDocuments/findProjectDocuments';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { standingOf } from '$lib/data/renewalsRegister/renewalStanding';
import { findRenewalEntries } from './keptRenewalEntries';
import type { RegisterChoice, RegisterRow, RenewalEntry } from '$lib/data/renewalsRegister/renewalEntry';
import type { SupabaseClient } from '@supabase/supabase-js';

export type { RegisterChoice };

/** The register with the people who can own a row and the documents that can evidence one. */
export type RenewalsRegister = { rows: RegisterRow[]; people: RegisterChoice[]; documents: RegisterChoice[] };

export const noOwnerName = 'Nobody: they left the organisation';

/** Everything a row is shown with: the organisation's people and documents, and every row, for where it stands today. */
type RowGround = { people: RegisterChoice[]; documents: RegisterChoice[]; entries: RenewalEntry[]; today: string };

/** The organisation's register, uncleared rows soonest to expire first, each row with its owner's name, its document's title and where it stands today. */
export async function readRenewalsRegister(supabase: SupabaseClient, organisationId: string, today: string): Promise<RenewalsRegister> {
	const owner = { kind: documentOwnerKinds.organisation, id: organisationId };
	const [entries, members, kept] = await Promise.all([
		findRenewalEntries(supabase, organisationId),
		getMembersOfOrganisation(supabase, organisationId),
		readDocumentsKeptFor(supabase, owner)
	]);
	const people = members.map((member) => ({ id: member.id, label: member.name }));
	const documents = kept.map((document) => ({ id: document.id, label: document.title }));
	const ground = { people, documents, entries, today };
	const onRegister = entries.filter((entry) => !entry.isCleared);
	return { rows: onRegister.map((entry) => rowOf(entry, ground)), people, documents };
}

function labelOf(choices: RegisterChoice[], id: string | null, missing: string): string {
	const choice = choices.find((candidate) => candidate.id === id);
	return choice?.label ?? missing;
}

function rowOf(entry: RenewalEntry, ground: RowGround): RegisterRow {
	const { people, documents, entries, today } = ground;
	const ownerName = labelOf(people, entry.ownerAccountId, noOwnerName);
	return { ...entry, ownerName, documentTitle: labelOf(documents, entry.documentId, ''), standing: standingOf(entry, entries, today) };
}
