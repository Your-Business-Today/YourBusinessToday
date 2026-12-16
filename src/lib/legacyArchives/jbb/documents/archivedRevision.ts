import type { BadgeTone } from '$lib/components/site/badgeTones';
import { fileSizeTextOf } from '../buildingControl/buildingControlFiles';
import { photoHrefOf } from '../progress/archivedProgressPhoto';
import { approvalWordingOf, DocumentWords, revisionTextOf } from './documentWords';

/** One issue of a document, as the portal's DrawingRevisions table kept it. */
export type ArchivedRevision = {
	revisionId: string;
	documentId: string;
	revisionText: string;
	fileName: string;
	issuedBy: string;
	receivedAt: string;
	isAmbiguous: boolean;
	viewCount: string;
	approvalStatus: string;
	statusName: string;
	statusTone: BadgeTone;
	approvedBy: string;
	sizeText: string;
	blobRef: string;
	metadataExtractedAt: string;
	analysedAt: string;
	href: string | null;
};

/** A revision from its kept row; where its file opens is found once the archive's stored files are read. */
export function archivedRevisionOf(fields: Record<string, string>, fileIds: Map<string, string> = new Map()): ArchivedRevision {
	const blobRef = fields.BlobRef ?? '';
	const approvalStatus = fields.ApprovalStatus ?? '';
	const wording = approvalWordingOf(approvalStatus);
	return {
		revisionId: fields.DrawingRevisionId ?? '',
		documentId: fields.DrawingId ?? '',
		revisionText: revisionTextOf(fields.RevisionLabel ?? ''),
		fileName: fields.FileName ?? '',
		issuedBy: (fields.IssuedByEmail ?? '').trim(),
		receivedAt: fields.ReceivedAt ?? '',
		isAmbiguous: fields.IsAmbiguous === DocumentWords.keptTrue,
		viewCount: fields.ViewCount ?? '0',
		approvalStatus,
		statusName: wording.name,
		statusTone: wording.tone,
		approvedBy: (fields.ApprovedByEmail ?? '').trim(),
		sizeText: fileSizeTextOf(fields.FileSizeBytes ?? ''),
		blobRef,
		metadataExtractedAt: fields.MetadataExtractedAt ?? '',
		analysedAt: fields.AnalysedAt ?? '',
		href: photoHrefOf(fileIds.get(blobRef) ?? null)
	};
}

/** The revisions newest first, as the portal's revision history listed them. */
export function revisionsNewestFirst(revisions: ArchivedRevision[]): ArchivedRevision[] {
	return [...revisions].sort((first, second) => second.receivedAt.localeCompare(first.receivedAt));
}
