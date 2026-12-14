import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedProjectOf, inWorkOrder } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { archivedClaimOf } from '$lib/legacyArchives/jbb/valuations/archivedClaim';
import { archivedPaymentCertificateOf, certificateGroupsOf } from '$lib/legacyArchives/jbb/valuations/paymentCertificates';
import { readFieldsOf, readFileIdsOf } from '../progress/progressTables';
import { ValuationTables } from './valuationTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** The payment certificate register as the export kept it, narrowed to one project when asked, each opening its stored copy. */
export async function readPaymentCertificatesIn(supabase: SupabaseClient, archive: LegacyArchive, askedProject: string | null) {
	const read = (tableName: string) => readFieldsOf(supabase, archive.id, tableName);
	const [certificateRows, claimRows, projectRows] = await Promise.all([
		read(ValuationTables.certificates),
		read(ValuationTables.claims),
		read(ValuationTables.projects)
	]);
	const claimNames = new Map(claimRows.map(archivedClaimOf).map(({ claimId, displayName }) => [claimId, displayName]));
	const allCertificates = certificateRows.map((fields) => archivedPaymentCertificateOf(fields, claimNames));
	const projects = inWorkOrder(projectRows.map(archivedProjectOf));
	const certificates = allCertificates.filter(({ projectId }) => askedProject === null || projectId === askedProject);
	const fileIds = await readFileIdsOf(supabase, archive.id, certificates.map(({ blobRef }) => blobRef).filter((blobRef) => blobRef !== ''));
	return {
		certificates,
		groups: certificateGroupsOf(certificates, projects),
		projects: projects.filter(({ projectId }) => allCertificates.some((certificate) => certificate.projectId === projectId)),
		fileIds: Object.fromEntries(fileIds)
	};
}
