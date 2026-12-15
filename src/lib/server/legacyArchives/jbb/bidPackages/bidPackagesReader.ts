import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedBidPackageOf } from '$lib/legacyArchives/jbb/bidPackages/bidPackageRecords';
import type { KeptBidPackages } from '$lib/legacyArchives/jbb/bidPackages/keptBidPackages';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { readRowsOfProject } from '../projects/archivedProjectsReader';
import { readFieldsOf } from '../progress/progressTables';
import { FinancialsTables } from '../financials/financialsTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The export's tables the bid package pages read, by the names the portal's export gave them. */
export const BidPackageTables = {
	packages: 'BidPackages',
	recipients: 'BidPackageRecipients',
	lineItems: 'BidPackageLineItems',
	approaches: 'BidPackageApproaches',
	trades: 'Trades',
	companyTrades: 'SubcontractorTrades',
	boqLines: 'BoqLineItems',
	variations: 'VariationOrderQuotes'
} as const;

/** A project's bid packages and every row their pages read, kept as the export held them; none for no such project. */
export async function readBidPackagesOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const projects = await readFieldsOf(supabase, archive.id, FinancialsTables.projects);
	const projectFields = projects.find((fields) => fields.ProjectId === projectId);
	if (projectFields === undefined) return null;
	const read = (tableName: string) => readFieldsOf(supabase, archive.id, tableName);
	const [packageRows, recipients, lineItems, approaches, subcontractors, trades, companyTrades, costCentres, boqLines, variations] = await Promise.all([
		readRowsOfProject(supabase, archive, BidPackageTables.packages, projectId),
		read(BidPackageTables.recipients),
		read(BidPackageTables.lineItems),
		read(BidPackageTables.approaches),
		read(FinancialsTables.subcontractors),
		read(BidPackageTables.trades),
		read(BidPackageTables.companyTrades),
		read(FinancialsTables.costCentres),
		read(BidPackageTables.boqLines),
		read(BidPackageTables.variations)
	]);
	const packages = packageRows.map(archivedBidPackageOf);
	const kept: KeptBidPackages = { packages, recipients, lineItems, approaches, subcontractors, trades, companyTrades, costCentres, boqLines, variations };
	return { project: archivedProjectOf(projectFields), kept };
}
