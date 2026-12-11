import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { companyDatesTable } from './companyDatesRow';
import type { DatedOrganisation } from './refreshCompanyDates';
import type { OrganisationModule } from '$lib/data/organisationModules';
import type { SupabaseClient } from '@supabase/supabase-js';

const deadlinesModule: OrganisationModule = 'deadlines';
const hoursBeforeReadingAgain = 20;
const millisecondsPerHour = 3_600_000;

type DueOrganisation = DatedOrganisation & { lastReadAt: string };

/** The organisations with Deadlines on and a company number whose dates were not read in the last 20 hours, never read first. */
export async function findDatedOrganisationsDue(supabase: SupabaseClient): Promise<DatedOrganisation[]> {
	const switchedOn = await findSwitchedOnOrganisationIds(supabase);
	if (switchedOn.length === 0) return [];
	const [organisations, lastReads] = await Promise.all([findNumberedOrganisations(supabase, switchedOn), findLastReads(supabase, switchedOn)]);
	const readBefore = new Date(Date.now() - hoursBeforeReadingAgain * millisecondsPerHour).toISOString();
	const withReads = organisations.map((organisation) => ({ ...organisation, lastReadAt: lastReads.get(organisation.id) ?? '' }));
	return withReads.filter((organisation) => organisation.lastReadAt < readBefore).sort(byLongestUnread);
}

function byLongestUnread(earlier: DueOrganisation, later: DueOrganisation): number {
	return earlier.lastReadAt.localeCompare(later.lastReadAt);
}

async function findSwitchedOnOrganisationIds(supabase: SupabaseClient): Promise<string[]> {
	const { data, error } = await supabase.from('organisation_modules').select('organisation_id').eq('module', deadlinesModule).eq('is_on', true);
	if (error) throw error;
	return data.map((row) => String(row.organisation_id));
}

async function findNumberedOrganisations(supabase: SupabaseClient, organisationIds: string[]): Promise<DatedOrganisation[]> {
	const { data, error } = await supabase.from('organisations').select('id, name, company_number').in('id', organisationIds).neq('company_number', '');
	if (error) throw error;
	return data.map((row) => ({ id: String(row.id), name: String(row.name), companyNumber: String(row.company_number) }));
}

async function findLastReads(supabase: SupabaseClient, organisationIds: string[]): Promise<Map<string, string>> {
	const { data, error } = await supabase.from(companyDatesTable).select('organisation_id, read_at').in('organisation_id', organisationIds);
	if (isSchemaNotYetMigrated(error)) return new Map();
	if (error) throw error;
	return new Map(data.map((row) => [String(row.organisation_id), String(row.read_at)]));
}
