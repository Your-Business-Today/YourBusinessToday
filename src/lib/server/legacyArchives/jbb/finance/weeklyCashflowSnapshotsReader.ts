import type { SupabaseClient } from '@supabase/supabase-js';
import { storedSnapshotOf } from '$lib/legacyArchives/jbb/finance/weeklyCashflowAsAt';
import type { WeeklyCashflowSnapshot } from '$lib/legacyArchives/jbb/finance/weeklyCashflowSnapshot';
import { readFieldsOf } from '../progress/progressTables';
import { FinanceTables } from './financeTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** Every Weekly Cashflow the portal stored on a Monday morning, read from the export; a row whose grid cannot be read is left out. */
export async function readWeeklyCashflowSnapshotsOf(supabase: SupabaseClient, archive: LegacyArchive): Promise<WeeklyCashflowSnapshot[]> {
	const rows = await readFieldsOf(supabase, archive.id, FinanceTables.weeklyCashflowSnapshots);
	const snapshots = rows.map(storedSnapshotOf);
	return snapshots.filter((snapshot): snapshot is WeeklyCashflowSnapshot => snapshot !== null);
}
