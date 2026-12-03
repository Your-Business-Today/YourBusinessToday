import type { SupabaseClient } from '@supabase/supabase-js';
import { credentialsTable, positionsTable } from './saveProfileFacts';
import { parseCredentialRecord, parsePositionRecord, type ProfileFacts } from './profileFactRecords';

const newestFirst = { ascending: false, nullsFirst: false };

/** What screenshots of the person's profile gave: their headline, location and about, career and credentials. */
export async function getProfileFacts(supabase: SupabaseClient, personId: string): Promise<ProfileFacts> {
	const [person, positions, credentials] = await Promise.all([
		supabase.from('people').select('headline, location, about, profile_capture_id').eq('id', personId).maybeSingle(),
		supabase
			.from(positionsTable)
			.select('*, network_organisations(name)')
			.eq('person_id', personId)
			.order('started_on', newestFirst),
		supabase.from(credentialsTable).select('*').eq('person_id', personId).order('created_at')
	]);
	for (const answer of [person, positions, credentials]) {
		if (answer.error) throw answer.error;
	}
	const row = (person.data ?? {}) as Record<string, unknown>;
	return {
		fields: { headline: textOrNull(row.headline), location: textOrNull(row.location), about: textOrNull(row.about) },
		profileCaptureId: textOrNull(row.profile_capture_id),
		positions: (positions.data ?? []).map(parsePositionRecord),
		credentials: (credentials.data ?? []).map(parseCredentialRecord)
	};
}

function textOrNull(value: unknown): string | null {
	return (value as string | null | undefined) ?? null;
}
