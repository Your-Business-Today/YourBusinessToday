import type { SupabaseClient } from '@supabase/supabase-js';
import { connectionHowLabels, type ConnectionHow } from '$lib/data/networkConnectionRules';
import { placeKey, placeKinds } from '$lib/data/networkPlaces';
import { positionKindLabels, type PositionKind } from '$lib/data/profileFactRules';
import { spokenProfileDate } from '$lib/data/profileFactDisplay';
import type { NetworkLink } from '$lib/data/networkRoute';

type Row = Record<string, unknown>;

const sitsOn = 'sits on';

/** Every link the network holds: connections, positions held, and the people who sit on each lead. */
export async function loadNetworkLinks(supabase: SupabaseClient): Promise<{ links: NetworkLink[]; ours: string[] }> {
	const [connections, positions, affiliations, organisations, ourPeople] = await Promise.all([
		supabase.from('network_connections').select('from_person_id, from_network_organisation_id, to_person_id, to_network_organisation_id, how, since, capture_id'),
		supabase.from('person_positions').select('person_id, network_organisation_id, kind, title, capture_id'),
		supabase.from('client_contacts').select('person_id, client_id').not('person_id', 'is', null),
		supabase.from('network_organisations').select('id, client_id').not('client_id', 'is', null),
		supabase.from('people').select('id').not('staff_profile_id', 'is', null)
	]);
	for (const answer of [connections, positions, affiliations, organisations, ourPeople]) {
		if (answer.error) throw answer.error;
	}
	const organisationKey = organisationKeyer(organisations.data as Row[]);
	return {
		links: [
			...(connections.data as Row[]).map((row) => connectionLink(row, organisationKey)),
			...(positions.data as Row[]).map((row) => positionLink(row, organisationKey)),
			...(affiliations.data as Row[]).map(affiliationLink)
		],
		ours: (ourPeople.data as Row[]).map((row) => placeKey(placeKinds.person, row.id as string))
	};
}

/** An organisation matched to a lead is the lead's place on the graph, so both routes meet there. */
function organisationKeyer(matched: Row[]): (organisationId: string) => string {
	const leadOf = new Map(matched.map((row) => [row.id as string, row.client_id as string]));
	return (organisationId) => {
		const clientId = leadOf.get(organisationId);
		if (clientId === undefined) return placeKey(placeKinds.organisation, organisationId);
		return placeKey(placeKinds.lead, clientId);
	};
}

function endKey(personId: unknown, organisationId: unknown, organisationKey: (id: string) => string): string {
	if (typeof personId === 'string') return placeKey(placeKinds.person, personId);
	return organisationKey(organisationId as string);
}

function connectionLink(row: Row, organisationKey: (id: string) => string): NetworkLink {
	const how = connectionHowLabels[row.how as ConnectionHow];
	const since = row.since as string | null;
	const phrase = since === null ? how : `${how} since ${spokenProfileDate(since)}`;
	const from = endKey(row.from_person_id, row.from_network_organisation_id, organisationKey);
	const to = endKey(row.to_person_id, row.to_network_organisation_id, organisationKey);
	return { from, to, phrase, captureId: (row.capture_id as string | null) ?? null };
}

function positionLink(row: Row, organisationKey: (id: string) => string): NetworkLink {
	const role = (row.title as string | null) ?? positionKindLabels[row.kind as PositionKind];
	const from = placeKey(placeKinds.person, row.person_id as string);
	return { from, to: organisationKey(row.network_organisation_id as string), phrase: `${role} at`, captureId: row.capture_id as string };
}

function affiliationLink(row: Row): NetworkLink {
	const from = placeKey(placeKinds.person, row.person_id as string);
	return { from, to: placeKey(placeKinds.lead, row.client_id as string), phrase: sitsOn, captureId: null };
}
