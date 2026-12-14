import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedWorkerOf, workersByName, type ArchivedWorker } from '$lib/legacyArchives/jbb/labour/archivedWorker';
import { readFieldsOf } from '../progress/progressTables';
import { LabourTables } from './labourTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** Every worker the export kept, A–Z, each with the company they came through. */
export async function readWorkersIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchivedWorker[]> {
	const [workerRows, subcontractorRows] = await Promise.all([
		readFieldsOf(supabase, archive.id, LabourTables.workers),
		readFieldsOf(supabase, archive.id, LabourTables.subcontractors)
	]);
	const companyNames = new Map(subcontractorRows.map((fields) => [fields.SubcontractorId ?? '', fields.CompanyName ?? '']));
	return workersByName(workerRows.map((fields) => archivedWorkerOf(fields, companyNames)));
}
