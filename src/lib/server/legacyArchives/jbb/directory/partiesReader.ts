import type { SupabaseClient } from '@supabase/supabase-js';
import { partiesOf, PartyKinds, type ArchivedParty, type PartyKind } from '$lib/legacyArchives/jbb/directory/archivedParty';
import { readFieldsOf } from '../progress/progressTables';
import { DirectoryTables } from './directoryTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const partyTables: Record<PartyKind['kind'], string> = {
	[PartyKinds.client.kind]: DirectoryTables.clients,
	[PartyKinds.architect.kind]: DirectoryTables.architects
};

/** The client accounts or architect practices the export kept, A–Z, each with its contact book. */
export async function readPartiesIn(supabase: SupabaseClient, archive: LegacyArchive, kind: PartyKind): Promise<ArchivedParty[]> {
	const read = (tableName: string) => readFieldsOf(supabase, archive.id, tableName);
	const [partyRows, contactRows] = await Promise.all([read(partyTables[kind.kind]), read(DirectoryTables.partyContacts)]);
	return partiesOf(kind, partyRows, contactRows);
}
