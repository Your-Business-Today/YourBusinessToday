import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { companyDatesTable } from './companyDatesRow';
import { findDeadlinesOrganisations } from './deadlinesOrganisations';
import { registeredNumberOf, type DatedOrganisation } from './refreshCompanyDates';
import type { SupabaseClient } from '@supabase/supabase-js';

const hoursBeforeReadingAgain = 20;
const millisecondsPerHour = 3_600_000;

type DueOrganisation = DatedOrganisation & { lastReadAt: string };

/** The organisations with Deadlines on and a company number whose dates were not read in the last 20 hours, never read first. */
export async function findDatedOrganisationsDue(supabase: SupabaseClient): Promise<DatedOrganisation[]> {
	const everyOrganisation = await findDeadlinesOrganisations(supabase);
	const organisations = everyOrganisation.filter((organisation) => registeredNumberOf(organisation) !== '');
	if (organisations.length === 0) return [];
	const lastReads = await findLastReads(supabase, organisations.map((organisation) => organisation.id));
	const readBefore = new Date(Date.now() - hoursBeforeReadingAgain * millisecondsPerHour).toISOString();
	const withReads = organisations.map((organisation) => ({ ...organisation, lastReadAt: lastReads.get(organisation.id) ?? '' }));
	return withReads.filter((organisation) => organisation.lastReadAt < readBefore).sort(byLongestUnread);
}

function byLongestUnread(earlier: DueOrganisation, later: DueOrganisation): number {
	return earlier.lastReadAt.localeCompare(later.lastReadAt);
}

async function findLastReads(supabase: SupabaseClient, organisationIds: string[]): Promise<Map<string, string>> {
	const { data, error } = await supabase.from(companyDatesTable).select('organisation_id, read_at').in('organisation_id', organisationIds);
	if (isSchemaNotYetMigrated(error)) return new Map();
	if (error) throw error;
	return new Map(data.map((row) => [String(row.organisation_id), String(row.read_at)]));
}
