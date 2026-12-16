import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedFirmOf, type ArchivedFirm } from '$lib/legacyArchives/jbb/directory/archivedFirm';
import { firmStandingsOf, type FirmStandings } from '$lib/legacyArchives/jbb/directory/firmStandings';
import { tradeNamesByCompany } from '$lib/legacyArchives/jbb/compliance/complianceExport';
import { keptDayOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
import { readFieldsOf } from '../progress/progressTables';
import { DirectoryTables } from './directoryTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** Every firm the export kept, each with its trades by name. */
export async function readFirmsIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchivedFirm[]> {
	const read = (tableName: string) => readFieldsOf(supabase, archive.id, tableName);
	const [firmRows, trades, companyTrades] = await Promise.all([read(DirectoryTables.firms), read(DirectoryTables.trades), read(DirectoryTables.firmTrades)]);
	const tradeNames = tradeNamesByCompany({ trades, companyTrades });
	return firmRows.map((fields) => archivedFirmOf(fields, tradeNames.get(fields.SubcontractorId ?? '') ?? []));
}

/** Where every firm's documents stood on the day the export was built. */
export async function readFirmStandingsIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<FirmStandings> {
	const documentRows = await readFieldsOf(supabase, archive.id, DirectoryTables.documents);
	return firmStandingsOf(documentRows, keptDayOf(archive.exportBuiltAt));
}
