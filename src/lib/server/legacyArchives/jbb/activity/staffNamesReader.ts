import type { SupabaseClient } from '@supabase/supabase-js';
import { staffNamesOf, type StaffNames } from '$lib/legacyArchives/jbb/activity/staffNames';
import { readFieldsOf } from '../progress/progressTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const directoryUsers = 'DirectoryUsers';

/** The staff names the export's directory gives, for naming whoever a stamp records. */
export async function readStaffNamesIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<StaffNames> {
	const users = await readFieldsOf(supabase, archive.id, directoryUsers);
	return staffNamesOf(users);
}
