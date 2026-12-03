import type { SupabaseClient } from '@supabase/supabase-js';
import { keepNetworkOrganisation } from './keepNetworkOrganisation';
import type { ProfileFactsRead, ProfileFields } from '$lib/data/validateProfileFacts';

export const positionsTable = 'person_positions';
export const credentialsTable = 'person_credentials';

/** Keeps what was read from one capture; reading the same capture again replaces what it gave before. */
export async function saveProfileFacts(supabase: SupabaseClient, facts: ProfileFactsRead): Promise<void> {
	await saveProfileFields(supabase, facts);
	await clearFactsOfCapture(supabase, facts.personId, facts.captureId);
	await insertRows(supabase, positionsTable, await positionRowsOf(supabase, facts));
	await insertRows(supabase, credentialsTable, credentialRowsOf(facts));
}

/** One at a time, so two positions at the same place keep one organisation between them. */
async function positionRowsOf(supabase: SupabaseClient, facts: ProfileFactsRead): Promise<Record<string, unknown>[]> {
	const rows: Record<string, unknown>[] = [];
	for (const position of facts.positions) {
		const organisationId = await keepNetworkOrganisation(supabase, position.organisation, facts.captureId);
		rows.push({
			person_id: facts.personId,
			network_organisation_id: organisationId,
			kind: position.kind,
			title: position.title,
			started_on: position.startedOn,
			ended_on: position.endedOn,
			is_current: position.isCurrent,
			capture_id: facts.captureId
		});
	}
	return rows;
}

function credentialRowsOf(facts: ProfileFactsRead): Record<string, unknown>[] {
	return facts.credentials.map((credential) => ({
		person_id: facts.personId,
		kind: credential.kind,
		label: credential.label,
		detail: credential.detail,
		awarded_on: credential.awardedOn,
		capture_id: facts.captureId
	}));
}

async function saveProfileFields(supabase: SupabaseClient, facts: ProfileFactsRead): Promise<void> {
	const changes = givenFields(facts.fields);
	const changedColumns = Object.keys(changes);
	if (changedColumns.length === 0) return;
	const { error } = await supabase
		.from('people')
		.update({ ...changes, profile_capture_id: facts.captureId })
		.eq('id', facts.personId);
	if (error) throw error;
}

function givenFields(fields: ProfileFields): Record<string, string> {
	return Object.fromEntries(Object.entries(fields).filter((entry): entry is [string, string] => entry[1] !== null));
}

async function clearFactsOfCapture(supabase: SupabaseClient, personId: string, captureId: string): Promise<void> {
	for (const table of [positionsTable, credentialsTable]) {
		const { error } = await supabase.from(table).delete().eq('person_id', personId).eq('capture_id', captureId);
		if (error) throw error;
	}
}

async function insertRows(supabase: SupabaseClient, table: string, rows: Record<string, unknown>[]): Promise<void> {
	if (rows.length === 0) return;
	const { error } = await supabase.from(table).insert(rows);
	if (error) throw error;
}
