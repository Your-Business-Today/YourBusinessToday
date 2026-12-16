import { archiveHref } from '../jbbArchiveSite';
import { revisionsNewestFirst, type ArchivedRevision } from './archivedRevision';
import { DocumentWords, RevisionApproval } from './documentWords';

/** One document on a project's register, as the portal's Drawings table kept it, with what its revisions say about it. */
export type ArchivedDocument = {
	documentId: string;
	projectId: string;
	folderId: string;
	code: string;
	title: string;
	name: string;
	isNamedByFile: boolean;
	latestFileName: string;
	approvedText: string | null;
	unapprovedCount: number;
	archivedCount: number;
	latestRevision: ArchivedRevision | null;
	latestRevisionId: string;
	createdAt: string;
	href: string;
};

/** A document from its kept row and every revision kept for it. */
export function archivedDocumentOf(fields: Record<string, string>, revisions: ArchivedRevision[]): ArchivedDocument {
	const documentId = fields.DrawingId ?? '';
	const projectId = fields.ProjectId ?? '';
	const ownRevisions = revisionsNewestFirst(revisions.filter((revision) => revision.documentId === documentId));
	const [latestRevision = null] = ownRevisions;
	const code = (fields.DrawingCode ?? '').trim();
	const title = (fields.Title ?? '').trim();
	const latestFileName = latestRevision?.fileName.trim() ?? '';
	return {
		documentId,
		projectId,
		folderId: fields.DrawingFolderId ?? '',
		code,
		title,
		name: [title, latestFileName, code].find((candidate) => candidate !== '') ?? DocumentWords.untitled,
		isNamedByFile: title === '' && latestFileName !== '',
		latestFileName,
		approvedText: approvedTextOf(fields.CurrentApprovedRevisionLabel ?? '', ownRevisions),
		unapprovedCount: countWithStatus(ownRevisions, RevisionApproval.unapproved),
		archivedCount: countWithStatus(ownRevisions, RevisionApproval.archived),
		latestRevision,
		latestRevisionId: latestRevision?.revisionId ?? '',
		createdAt: fields.CreatedAt ?? '',
		href: documentHrefOf(projectId, documentId)
	};
}

/** The register's order: coded documents by code, then the uncoded by title, then by file. */
export function documentsInRegisterOrder(documents: ArchivedDocument[]): ArchivedDocument[] {
	return [...documents].sort(
		(first, second) =>
			Number(first.code === '') - Number(second.code === '') ||
			caseless(first.code, second.code) ||
			caseless(first.title, second.title) ||
			caseless(first.latestFileName, second.latestFileName)
	);
}

export const documentsHrefOf = (projectId: string): string => archiveHref(`/projects/${projectId}/documents`);

export const documentHrefOf = (projectId: string, documentId: string): string => `${documentsHrefOf(projectId)}/${documentId}`;

function approvedTextOf(approvedLabel: string, revisions: ArchivedRevision[]): string | null {
	const hasApproved = countWithStatus(revisions, RevisionApproval.approved) > 0;
	if (!hasApproved) return null;
	const label = approvedLabel.trim();
	return label === '' ? DocumentWords.approvedWithoutRevision : `Rev ${label}`;
}

function countWithStatus(revisions: ArchivedRevision[], status: string): number {
	return revisions.filter((revision) => revision.approvalStatus === status).length;
}

function caseless(first: string, second: string): number {
	return first.localeCompare(second, 'en-GB', { sensitivity: 'base' });
}
