import type { SupabaseClient } from '@supabase/supabase-js';
import { getPickedProspect } from '$lib/server/pickedProspects/pickedProspectWriter';
import { noSuchPickedFirm } from '$lib/data/pickedProspects/pickedProspectAnswer';
import { readFinding, type FindingFields, type FindingSeed } from './validateFinding';
import { saveFinding } from './findingWriter';

/**
 * The one door a finding comes in by, from the site's form and from the connector alike: checked against its
 * columns, refused for a firm YBT never picked, then kept. Answers what was kept, or the refusal.
 */
export async function keepFinding(supabase: SupabaseClient, fields: FindingFields, recordedBy: string): Promise<FindingSeed | string> {
	const seed = readFinding(fields);
	if (typeof seed === 'string') return seed;
	const picked = await getPickedProspect(supabase, seed.companyNumber);
	if (picked === null) return noSuchPickedFirm;
	await saveFinding(supabase, seed, recordedBy);
	return seed;
}
