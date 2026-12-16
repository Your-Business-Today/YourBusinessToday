import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { cisVerificationOf, firmDetailsOf } from '$lib/legacyArchives/jbb/directory/firmDetails';
import { firmContactsOf, primaryContactLineOf } from '$lib/legacyArchives/jbb/directory/firmContacts';
import { firmDocumentsOf } from '$lib/legacyArchives/jbb/directory/firmDocuments';
import { contactLineOf } from '$lib/legacyArchives/jbb/directory/archivedFirm';
import { keptDayOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
import { readFieldsOf, readFileIdsOf } from '../progress/progressTables';
import { readFirmsIn } from './firmsReader';
import { DirectoryTables } from './directoryTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchFirm = 'The export kept no company at this address.';

/** One firm of the directory: its details, trades, other contacts, CIS verification and compliance documents. */
export async function loadFirm(supabase: SupabaseClient, archive: LegacyArchive | null, firmId: string) {
	if (archive === null) error(notFound, noSuchFirm);
	const [firms, contactRows, documentRows] = await Promise.all([
		readFirmsIn(supabase, archive),
		readFieldsOf(supabase, archive.id, DirectoryTables.firmContacts),
		readFieldsOf(supabase, archive.id, DirectoryTables.documents)
	]);
	const firm = firms.find((candidate) => candidate.firmId === firmId);
	if (firm === undefined) error(notFound, noSuchFirm);
	const ownDocuments = documentRows.filter((fields) => fields.SubcontractorId === firmId);
	const fileIds = await readFileIdsOf(supabase, archive.id, ownDocuments.map((fields) => fields.BlobPath ?? '').filter((path) => path !== ''));
	return {
		firm,
		contactLine: contactLineOf(firm),
		details: firmDetailsOf(firm),
		primaryContactLine: primaryContactLineOf(firm.contactName, firm.contactEmail),
		contacts: firmContactsOf(contactRows, firmId),
		cisVerification: cisVerificationOf(firm),
		documents: firmDocumentsOf(ownDocuments, keptDayOf(archive.exportBuiltAt), fileIds)
	};
}

/** A firm's page as it reads it. */
export type FirmPage = Awaited<ReturnType<typeof loadFirm>>;
