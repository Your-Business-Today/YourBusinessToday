import type { SupabaseClient } from '@supabase/supabase-js';
import { capturePageKindLabels } from '$lib/data/captureRules';
import { getCaptures } from '$lib/server/captures/getCaptures';
import { getConnectionsOfPerson } from './getConnections';
import { getProfileFacts } from './getProfileFacts';
import { connectionPhrase, otherEnd } from '$lib/data/connectionDisplay';
import { lawfulBasisOfTheNetwork } from '$lib/data/networkPrivacy';
import type { PersonInFull } from '$lib/server/people/getPerson';

/** Everything the prospect network holds about a person, every fact naming the screenshot it came from. */
export async function exportPersonNetwork(supabase: SupabaseClient, person: PersonInFull) {
	const [captures, facts, connections] = await Promise.all([
		getCaptures(supabase, { column: 'person_id', id: person.id }),
		getProfileFacts(supabase, person.id),
		getConnectionsOfPerson(supabase, person.id)
	]);
	return {
		person: { id: person.id, name: person.name },
		exportedAt: new Date().toISOString(),
		lawfulBasis: lawfulBasisOfTheNetwork,
		screenshots: captures.map((capture) => ({
			captureId: capture.id,
			page: capturePageKindLabels[capture.pageKind],
			pageAddress: capture.pageAddress,
			whatItShows: capture.whatItShows,
			suppliedBy: capture.suppliedByName,
			suppliedAt: capture.suppliedAt
		})),
		profile: { ...facts.fields, captureId: facts.profileCaptureId },
		positions: facts.positions.map(({ id, ...position }) => position),
		credentials: facts.credentials.map(({ id, ...credential }) => credential),
		connections: connections.map((connection) => ({
			with: otherEnd(connection, person.id).name,
			how: connectionPhrase(connection),
			captureId: connection.captureId
		}))
	};
}
