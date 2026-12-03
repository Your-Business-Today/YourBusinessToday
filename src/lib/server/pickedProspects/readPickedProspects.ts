import type { SupabaseClient } from '@supabase/supabase-js';
import { findRegisterStanding } from '$lib/server/clients/area/findRegisterStanding';
import { readPickedRows, readReadyToApproachNumbers } from './pickedProspectWriter';
import type { PickedListing } from '$lib/data/pickedProspects/pickedListing';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';
import type { RegisterCompany } from '$lib/server/register/registerCompanyRecord';

/** The most firms one reading of the list shows. */
export const mostPickedListed = 200;

/**
 * The picked firms with the register's name and address, the client each already is on the register, if any, and
 * whether each is waiting for an approach.
 */
export async function readPickedProspects(supabase: SupabaseClient, listing: PickedListing, most: number): Promise<PickedProspect[]> {
	const rows = await readPickedRows(supabase, listing, most);
	const companyNumbers = rows.map((row) => row.companyNumber);
	const [companies, standings, readyNumbers] = await Promise.all([
		readRegisterCompaniesByNumber(supabase, companyNumbers),
		findRegisterStanding(supabase, companyNumbers),
		readReadyToApproachNumbers(supabase, companyNumbers)
	]);
	return rows.map((row) => {
		const standing = standings.get(row.companyNumber) ?? null;
		const isReadyToApproach = readyNumbers.has(row.companyNumber);
		return { ...row, ...namedBy(companies.get(row.companyNumber)), clientId: standing?.clientId ?? null, isReadyToApproach };
	});
}

function namedBy(company: RegisterCompany | undefined): { name: string; registeredAddress: string } {
	if (company === undefined) return { name: '', registeredAddress: '' };
	return { name: company.name, registeredAddress: company.registeredAddress };
}
