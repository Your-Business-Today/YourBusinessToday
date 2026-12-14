import type { SupabaseClient } from '@supabase/supabase-js';
import { emergencyContactsOf, type EmergencyContact } from '$lib/legacyArchives/jbb/compliance/emergencyContacts';
import { readFieldsOf } from '../progress/progressTables';
import { ComplianceTables } from './complianceTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** Each person's latest emergency contact the portal kept, A–Z. */
export async function readEmergencyContactsIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<EmergencyContact[]> {
	const submissions = await readFieldsOf(supabase, archive.id, ComplianceTables.formSubmissions);
	return emergencyContactsOf(submissions);
}
