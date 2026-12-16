import type { SupabaseClient } from '@supabase/supabase-js';
import { partiesOf, type ArchivedParty, type PartyKind } from '$lib/legacyArchives/jbb/directory/archivedParty';
import { readFieldsOf } from '../progress/progressTables';
import { DirectoryTables } from './directoryTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The client accounts or architect practices the export kept, A–Z, each with its contact book. */
export async function readPartiesIn(supabase: SupabaseClient, archive: LegacyArchive, kind: PartyKind): Promise<ArchivedParty[]> {
	const read = (tableName: string) => readFieldsOf(supabase, archive.id, tableName);
	const [partyRows, contactRows] = await Promise.all([read(kind.tableName), read(DirectoryTables.partyContacts)]);
	return partiesOf(kind, partyRows, contactRows);
}
