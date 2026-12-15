import type { SupabaseClient } from '@supabase/supabase-js';
import type { MonthKey } from '$lib/data/books/monthKey';
import { serviceCostLinesOf, type ServiceCostLine } from '$lib/data/books/serviceCosts/serviceCostLines';
import type { PayingCompany } from '$lib/data/books/serviceCosts/payingCompany';
import { getOrganisations } from '$lib/server/organisations/getOrganisations';
import { findKeptServiceCosts } from './serviceCostRecords';
import { readServiceCostsFromBooks } from './serviceCostsFromBooks';
import { findServicePayers } from './servicePayers';


/** The services register for a month: every service's bills, from these books and those kept, and the companies that can pay. */
export type ServiceCostsRegister = { month: MonthKey; lines: ServiceCostLine[]; companies: PayingCompany[] };

export async function readServiceCosts(supabase: SupabaseClient, organisationId: string, month: MonthKey): Promise<ServiceCostsRegister> {
	const [ownCosts, keptCosts, shouldPayBy, organisations] = await Promise.all([
		readServiceCostsFromBooks(supabase, organisationId, month),
		findKeptServiceCosts(supabase, organisationId, month),
		findServicePayers(supabase, organisationId),
		getOrganisations(supabase)
	]);
	const companies = organisations.map((organisation) => ({ id: organisation.id, name: organisation.name }));
	const companyNames = new Map(companies.map((company) => [company.id, company.name]));
	const lines = serviceCostLinesOf({ costs: [...ownCosts, ...keptCosts], shouldPayBy, companyNames });
	return { month, lines, companies };
}
