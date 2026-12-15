import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedFormLinkOf, archivedFormPackOf, type ArchivedFormLink, type ArchivedFormPack } from '$lib/legacyArchives/jbb/forms/formLinks';
import { readFieldsOf } from '../progress/progressTables';
import { FormsTables } from './formsTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The one-time links the office sent, newest first. */
export async function readFormLinksIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchivedFormLink[]> {
	const rows = await readFieldsOf(supabase, archive.id, FormsTables.invites);
	return rows.map(archivedFormLinkOf).sort((one, other) => other.sentAt.localeCompare(one.sentAt));
}

/** The new starter packs the office sent, newest first. */
export async function readFormPacksIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchivedFormPack[]> {
	const rows = await readFieldsOf(supabase, archive.id, FormsTables.packs);
	return rows.map(archivedFormPackOf).sort((one, other) => other.sentAt.localeCompare(one.sentAt));
}
