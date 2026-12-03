import type { SupabaseClient } from '@supabase/supabase-js';
import { addNetworkPerson, findNamesakes } from './networkPeople';
import { connectionsTable } from './saveConnections';
import { getPerson } from '$lib/server/people/getPerson';
import type { HandConnection } from '$lib/data/validateHandConnection';

const connectedToThemselves = 'A person cannot be connected to themselves. Nothing was saved.';

export const noSuchPersonToConnect = 'No person on the People register has that id, so nothing was saved.';

/** The other person's record: the one named by id, the one person of that name, or someone new; or why it is unclear. */
async function otherPersonOf(supabase: SupabaseClient, other: HandConnection['other']): Promise<{ id: string } | string> {
	if ('personId' in other) return (await getPerson(supabase, other.personId)) === null ? noSuchPersonToConnect : { id: other.personId };
	const namesakes = await findNamesakes(supabase, other.name);
	if (namesakes.length > 1) return `More than one person on the People register is called ${other.name}: add it from the right one's page. Nothing was saved.`;
	const [namesake] = namesakes;
	return { id: namesake === undefined ? await addNetworkPerson(supabase, other.name) : namesake.id };
}

/**
 * Keeps who a person knows as someone typed it in, with no screenshot behind it, so it counts in the warmest way in at
 * once. Answers the refusal, or null once saved.
 */
export async function saveHandConnection(supabase: SupabaseClient, connection: HandConnection, addedBy: string): Promise<string | null> {
	const person = await getPerson(supabase, connection.personId);
	if (person === null) return noSuchPersonToConnect;
	const otherPerson = await otherPersonOf(supabase, connection.other);
	if (typeof otherPerson === 'string') return otherPerson;
	if (otherPerson.id === person.id) return connectedToThemselves;
	const row = { from_person_id: person.id, to_person_id: otherPerson.id, how: connection.how, since: connection.since, capture_id: null, added_by: addedBy };
	const { error } = await supabase.from(connectionsTable).insert(row);
	if (error) throw error;
	return null;
}
