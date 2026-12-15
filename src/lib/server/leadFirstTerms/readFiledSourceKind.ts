import { isUuid } from '$lib/data/isUuid';
import { sourceKindOf, sourceKindWhenUnnamed, type SourceKind } from '$lib/data/sourceKind';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

/**
 * The kind of a source the organisation filed before, read as the service since whoever asks may not see it.
 * A source that cannot be found, or read before migration 0470 has run, is the kind the first terms hold back.
 */
export async function readFiledSourceKind(organisationId: string, sourceId: string): Promise<SourceKind> {
	if (!isUuid(sourceId)) return sourceKindWhenUnnamed;
	const { data, error } = await supabaseServiceClient()
		.from('business_brain_sources')
		.select('kind')
		.eq('id', sourceId)
		.eq('organisation_id', organisationId)
		.maybeSingle();
	if (error) return sourceKindWhenUnnamed;
	return sourceKindOf(data?.kind);
}
