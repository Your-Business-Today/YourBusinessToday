import type { SupabaseClient } from '@supabase/supabase-js';
import { boqLinesOf } from '$lib/legacyArchives/jbb/stock/boqLines';
import { costCodesOf } from '$lib/legacyArchives/jbb/stock/costCodes';
import { inventoryOf } from '$lib/legacyArchives/jbb/stock/inventoryItems';
import { ratesOf, staleCountOf } from '$lib/legacyArchives/jbb/stock/rateLibrary';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { readRowsOfProject } from '../projects/archivedProjectsReader';
import { readFieldsOf } from '../progress/progressTables';
import { FinancialsTables } from '../financials/financialsTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The export's tables the bill of quantities, inventory, cost code and rate pages read, by the names the portal's export gave them. */
export const StockTables = { boqLines: 'BoqLineItems', inventory: 'InventoryItems', rates: 'Rates' } as const;

/** A project's bill of quantities, its suppliers named; none for no such project. */
export async function readBoqOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const project = await readProjectOf(supabase, archive, projectId);
	if (project === null) return null;
	const [lines, companies] = await Promise.all([readRowsOfProject(supabase, archive, StockTables.boqLines, projectId), readFieldsOf(supabase, archive.id, FinancialsTables.subcontractors)]);
	return { project, lines: boqLinesOf(lines, companies) };
}

/** A project's kit and materials; none for no such project. */
export async function readInventoryOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const project = await readProjectOf(supabase, archive, projectId);
	if (project === null) return null;
	const items = await readRowsOfProject(supabase, archive, StockTables.inventory, projectId);
	return { project, items: inventoryOf(items) };
}

/** The cost code master, the retired codes only when asked for. */
export async function readCostCodesIn(supabase: SupabaseClient, archive: LegacyArchive, isShowingRetired: boolean) {
	const centres = await readFieldsOf(supabase, archive.id, FinancialsTables.costCentres);
	return costCodesOf(centres, isShowingRetired);
}

/** The rate library, with how many rates were stale on the day the export was taken. */
export async function readRateLibraryIn(supabase: SupabaseClient, archive: LegacyArchive) {
	const rates = await readFieldsOf(supabase, archive.id, StockTables.rates);
	return { rates: ratesOf(rates), staleCount: staleCountOf(rates, archive.exportBuiltAt) };
}

async function readProjectOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const projects = await readFieldsOf(supabase, archive.id, FinancialsTables.projects);
	const projectFields = projects.find((fields) => fields.ProjectId === projectId);
	if (projectFields === undefined) return null;
	return archivedProjectOf(projectFields);
}
