import type { DatedOrganisation } from './refreshCompanyDates';
import type { OrganisationModule } from '$lib/data/organisationModules';
import type { SupabaseClient } from '@supabase/supabase-js';

const deadlinesModule: OrganisationModule = 'deadlines';

/** Every organisation with Deadlines switched on, with the company number on its details, blank where it has none. */
export async function findDeadlinesOrganisations(supabase: SupabaseClient): Promise<DatedOrganisation[]> {
	const { data: switchedOn, error: moduleError } = await supabase.from('organisation_modules').select('organisation_id').eq('module', deadlinesModule).eq('is_on', true);
	if (moduleError) throw moduleError;
	const organisationIds = switchedOn.map((row) => String(row.organisation_id));
	if (organisationIds.length === 0) return [];
	const { data, error } = await supabase.from('organisations').select('id, name, company_number').in('id', organisationIds);
	if (error) throw error;
	return data.map((row) => ({ id: String(row.id), name: String(row.name), companyNumber: String(row.company_number ?? '') }));
}
