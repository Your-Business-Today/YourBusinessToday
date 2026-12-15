import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { reconciliationMovesOf } from '$lib/legacyArchives/jbb/finance/reconciliationMoves';
import { readRowsOfProject } from '../projects/archivedProjectsReader';
import { FinanceTables } from './financeTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** A project's Reconciliation Audit: every cost centre move the portal recorded on it; none for no such project. */
export async function readReconciliationAuditOf(supabase: SupabaseClient, archive: LegacyArchive, projectId: string) {
	const ofProject = (tableName: string) => readRowsOfProject(supabase, archive, tableName, projectId);
	const [projectRows, auditRows] = await Promise.all([ofProject(FinanceTables.projects), ofProject(FinanceTables.auditEvents)]);
	const [projectFields] = projectRows;
	if (projectFields === undefined) return null;
	return { project: archivedProjectOf(projectFields), moves: reconciliationMovesOf(auditRows) };
}
