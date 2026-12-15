import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import type { FinancialsExport, KeptRow } from '$lib/legacyArchives/jbb/financials/financialsExport';
import { cashflowStatementOf } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowStatement';
import { archivedValuationInvoiceOf } from '$lib/legacyArchives/jbb/valuations/archivedValuationInvoice';
import { readRowsOfProject } from '../projects/archivedProjectsReader';
import { readFieldsOf } from '../progress/progressTables';
import { FinancialsTables, ProjectScopedTables } from '../financials/financialsTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const CashflowTables = {
	...FinancialsTables,
	invoices: 'ValuationInvoices',
	retentionTerms: 'ProjectRetentions',
	variations: 'VariationOrderQuotes'
} as const;
const cashflowScopedTables = new Set([...ProjectScopedTables, CashflowTables.invoices, CashflowTables.retentionTerms, CashflowTables.variations]);

type TableKey = Exclude<keyof typeof CashflowTables, 'projects'>;

/** A project's Cashflow tab as the portal showed it; none for no such project. Every project is read, since a bill tracked to this site may sit on another. */
export async function readCashflowOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const allProjects = await readFieldsOf(supabase, archive.id, CashflowTables.projects);
	const projectFields = allProjects.find((fields) => fields.ProjectId === projectId);
	if (projectFields === undefined) return null;
	const rows = await readTablesOf(supabase, archive, projectId);
	const { invoices, retentionTerms, variations, ...kept } = rows;
	const financialsExport: FinancialsExport = { projectId, ...kept };
	const [terms] = retentionTerms;
	const statement = cashflowStatementOf({
		projectFields,
		kept: financialsExport,
		invoices: invoices.map(archivedValuationInvoiceOf),
		retentionTerms: terms ?? null,
		variations,
		allProjects
	});
	return { project: archivedProjectOf(projectFields), projectFields, retentionTerms: terms ?? null, statement };
}

async function readTablesOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const read = (tableName: string) =>
		cashflowScopedTables.has(tableName)
			? readRowsOfProject(supabase, archive, tableName, projectId)
			: readFieldsOf(supabase, archive.id, tableName);
	const keys = (Object.keys(CashflowTables) as (keyof typeof CashflowTables)[]).filter((key): key is TableKey => key !== 'projects');
	const tables = await Promise.all(keys.map((key) => read(CashflowTables[key])));
	return Object.fromEntries(keys.map((key, index) => [key, tables[index]])) as Record<TableKey, KeptRow[]>;
}
