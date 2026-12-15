import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedWorkOrderLineOf, archivedWorkOrderOf } from '$lib/legacyArchives/jbb/workOrders/workOrderRecords';
import type { KeptWorkOrders } from '$lib/legacyArchives/jbb/workOrders/workOrdersTab';
import { readRowsOfProject } from '../projects/archivedProjectsReader';
import { readFieldsOf } from '../progress/progressTables';
import { FinancialsTables } from '../financials/financialsTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** A project's work orders and everything their tab and sheets read, kept as the export held them; none for no such project. */
export async function readWorkOrdersOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const projects = await readFieldsOf(supabase, archive.id, FinancialsTables.projects);
	const projectFields = projects.find((fields) => fields.ProjectId === projectId);
	if (projectFields === undefined) return null;
	const project = archivedProjectOf(projectFields);
	const [orderRows, lineRows, links, ledgerLines, costCentres, subcontractors] = await Promise.all([
		readRowsOfProject(supabase, archive, FinancialsTables.workOrders, projectId),
		readFieldsOf(supabase, archive.id, FinancialsTables.workOrderLines),
		readFieldsOf(supabase, archive.id, FinancialsTables.workOrderLinks),
		readFieldsOf(supabase, archive.id, FinancialsTables.ledgerLines),
		readFieldsOf(supabase, archive.id, FinancialsTables.costCentres),
		readFieldsOf(supabase, archive.id, FinancialsTables.subcontractors)
	]);
	const orders = orderRows.map((fields) => archivedWorkOrderOf(fields, project.reference));
	const orderIds = new Set(orders.map((order) => order.workOrderId.toLowerCase()));
	const lines = lineRows.map(archivedWorkOrderLineOf).filter((line) => orderIds.has(line.workOrderId.toLowerCase()));
	const kept: KeptWorkOrders = { projectId, links, ledgerLines, orders, lines, costCentres, subcontractors };
	return { project, projectFields, kept };
}
