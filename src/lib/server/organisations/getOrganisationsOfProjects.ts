import type { NamedOrganisation } from '$lib/data/organisationNames';
import type { SupabaseClient } from '@supabase/supabase-js';

const projectOrganisationColumns = 'id, organisation_id, organisations(name)';

/** The organisation each project sits under, by project id; null for a project under none. */
export async function getOrganisationsOfProjects(
	supabase: SupabaseClient,
	projectIds: string[]
): Promise<Map<string, NamedOrganisation | null>> {
	if (projectIds.length === 0) return new Map();
	const { data, error } = await supabase.from('projects').select(projectOrganisationColumns).in('id', projectIds);
	if (error) throw error;
	const rows = (data ?? []) as Record<string, unknown>[];
	return new Map(rows.map((row) => [row.id as string, organisationOf(row)]));
}

function organisationOf(row: Record<string, unknown>): NamedOrganisation | null {
	const organisationId = (row.organisation_id as string | null) ?? null;
	if (organisationId === null) return null;
	const organisation = row.organisations as { name: string } | null;
	return { id: organisationId, name: organisation?.name ?? '' };
}
