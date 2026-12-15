import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedAuditEventOf, type ArchivedAuditEvent } from '$lib/legacyArchives/jbb/communications/auditEvents';
import { readFieldsOf } from '../progress/progressTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const auditEvents = 'AuditEvents';

/** Every event on the portal's audit trail, as the export kept it. */
export async function readAuditEventsIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchivedAuditEvent[]> {
	const rows = await readFieldsOf(supabase, archive.id, auditEvents);
	return rows.map(archivedAuditEventOf);
}
