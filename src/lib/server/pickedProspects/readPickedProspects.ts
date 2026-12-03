import type { SupabaseClient } from '@supabase/supabase-js';
import { findRegisterStanding } from '$lib/server/clients/area/findRegisterStanding';
import { countFindings } from '$lib/server/prospectResearch/findingWriter';
import { getPickedProspect, readPickedRows, readReadyToApproachNumbers } from './pickedProspectWriter';
import type { PickedProspectRow } from './pickedProspectRecord';
import type { PickedListing } from '$lib/data/pickedProspects/pickedListing';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';
import type { RegisterCompany } from '$lib/server/register/registerCompanyRecord';

/** The most firms one reading of the list shows. */
export const mostPickedListed = 200;

/**
 * The picked firms with the register's name and address, the client each already is on the register, if any, and
 * whether each is waiting for an approach, and how many of its five findings are kept.
 */
export async function readPickedProspects(supabase: SupabaseClient, listing: PickedListing, most: number): Promise<PickedProspect[]> {
	return withRegisterStanding(supabase, await readPickedRows(supabase, listing, most));
}

/** One picked firm as the list shows it, or null when YBT never picked it. */
export async function readPickedProspect(supabase: SupabaseClient, companyNumber: string): Promise<PickedProspect | null> {
	const row = await getPickedProspect(supabase, companyNumber);
	if (row === null) return null;
	const [prospect] = await withRegisterStanding(supabase, [row]);
	return prospect;
}

async function withRegisterStanding(supabase: SupabaseClient, rows: PickedProspectRow[]): Promise<PickedProspect[]> {
	const companyNumbers = rows.map((row) => row.companyNumber);
	const [companies, standings, readyNumbers, findingCounts] = await Promise.all([
		readRegisterCompaniesByNumber(supabase, companyNumbers),
		findRegisterStanding(supabase, companyNumbers),
		readReadyToApproachNumbers(supabase, companyNumbers),
		countFindings(supabase, companyNumbers)
	]);
	return rows.map((row) => {
		const standing = standings.get(row.companyNumber) ?? null;
		const isReadyToApproach = readyNumbers.has(row.companyNumber);
		const findingCount = findingCounts.get(row.companyNumber) ?? 0;
		return { ...row, ...namedBy(companies.get(row.companyNumber)), clientId: standing?.clientId ?? null, isReadyToApproach, findingCount };
	});
}

function namedBy(company: RegisterCompany | undefined): { name: string; registeredAddress: string } {
	if (company === undefined) return { name: '', registeredAddress: '' };
	return { name: company.name, registeredAddress: company.registeredAddress };
}
