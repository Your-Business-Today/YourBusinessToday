import type { SupabaseClient } from '@supabase/supabase-js';
import { addNetworkPerson, ensureStaffPerson } from './networkPeople';
import { keepNetworkOrganisation } from './keepNetworkOrganisation';
import { connectionEndKinds, type ConnectionEnd } from '$lib/data/validateConnectionEnd';
import type { ConnectionsRead } from '$lib/data/validateConnections';

export const connectionsTable = 'network_connections';

type EndColumns = { personId: string | null; organisationId: string | null };

/** Keeps what one capture shows of who is connected to whom; saving the same capture again replaces it. */
export async function saveConnections(supabase: SupabaseClient, accountId: string, read: ConnectionsRead): Promise<void> {
	const newPeople = new Map<string, string>();
	const endOf = (end: ConnectionEnd) => resolveEnd(supabase, { accountId, captureId: read.captureId, newPeople }, end);
	const rows: Record<string, unknown>[] = [];
	for (const connection of read.connections) {
		const from = await endOf(connection.from);
		const to = await endOf(connection.to);
		rows.push({
			from_person_id: from.personId,
			from_network_organisation_id: from.organisationId,
			to_person_id: to.personId,
			to_network_organisation_id: to.organisationId,
			how: connection.how,
			since: connection.since,
			capture_id: read.captureId
		});
	}
	const { error: clearing } = await supabase.from(connectionsTable).delete().eq('capture_id', read.captureId);
	if (clearing) throw clearing;
	const { error } = await supabase.from(connectionsTable).insert(rows);
	if (error) throw error;
}

type Resolving = { accountId: string; captureId: string; newPeople: Map<string, string> };

/** One end as the ids it is kept under; a new person named twice in one capture is added once. */
async function resolveEnd(supabase: SupabaseClient, resolving: Resolving, end: ConnectionEnd): Promise<EndColumns> {
	if (end.kind === connectionEndKinds.person) return { personId: end.personId, organisationId: null };
	if (end.kind === connectionEndKinds.ourselves) return { personId: await ensureStaffPerson(supabase, resolving.accountId), organisationId: null };
	if (end.kind === connectionEndKinds.organisation) {
		return { personId: null, organisationId: await keepNetworkOrganisation(supabase, end.organisation, resolving.captureId) };
	}
	const known = resolving.newPeople.get(end.name);
	if (known !== undefined) return { personId: known, organisationId: null };
	const personId = await addNetworkPerson(supabase, end.name);
	resolving.newPeople.set(end.name, personId);
	return { personId, organisationId: null };
}
