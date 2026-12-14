import type { SupabaseClient } from '@supabase/supabase-js';
import { complianceRegisterOf } from '$lib/legacyArchives/jbb/compliance/complianceRegister';
import { keptDayOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
import { readFieldsOf, readFileIdsOf } from '../progress/progressTables';
import { ComplianceTables } from './complianceTables';
import type { ComplianceRow } from '$lib/legacyArchives/jbb/compliance/complianceRow';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The compliance register as it stood when the export was built, each document opening its stored copy where kept. */
export async function readComplianceRegisterIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<ComplianceRow[]> {
	const read = (tableName: string) => readFieldsOf(supabase, archive.id, tableName);
	const [companies, documents, trades, companyTrades, workOrders, projects] = await Promise.all([
		read(ComplianceTables.companies),
		read(ComplianceTables.documents),
		read(ComplianceTables.trades),
		read(ComplianceTables.companyTrades),
		read(ComplianceTables.workOrders),
		read(ComplianceTables.projects)
	]);
	const blobPaths = documents.map((fields) => fields.BlobPath ?? '').filter((blobPath) => blobPath !== '');
	const fileIds = await readFileIdsOf(supabase, archive.id, blobPaths);
	const kept = { companies, documents, trades, companyTrades, workOrders, projects };
	return complianceRegisterOf(kept, keptDayOf(archive.exportBuiltAt), fileIds);
}
