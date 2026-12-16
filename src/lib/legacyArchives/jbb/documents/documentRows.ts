import { keptDateOf } from '../variations/variationReadings';
import { documentsHrefOf, type ArchivedDocument } from './archivedDocument';
import { registerPipelineBadgesOf, statusBadgesOf, type DocumentBadge } from './documentBadges';
import { DocumentWords } from './documentWords';

/** One line of the document register as the portal drew it. */
export type DocumentRow = {
	documentId: string;
	href: string;
	code: string;
	name: string;
	isNamedByFile: boolean;
	fileText: string;
	approvedText: string | null;
	statusBadges: DocumentBadge[];
	pipelineBadges: DocumentBadge[];
	addedText: string;
};

const approvedOnlyQuery = 'approved';
const approvedOnlyValue = 'only';

/** A document as its register line reads. */
export function documentRowOf(document: ArchivedDocument): DocumentRow {
	return {
		documentId: document.documentId,
		href: document.href,
		code: document.code === '' ? DocumentWords.blank : document.code,
		name: document.name,
		isNamedByFile: document.isNamedByFile,
		fileText: document.latestFileName === '' ? DocumentWords.blank : document.latestFileName,
		approvedText: document.approvedText,
		statusBadges: statusBadgesOf(document),
		pipelineBadges: registerPipelineBadgesOf(document),
		addedText: keptDateOf(document.createdAt)
	};
}

/** Whether the register was asked for its approved documents alone, as the portal's "Showing approved" switch did. */
export function isApprovedOnlyAt(url: URL): boolean {
	return url.searchParams.get(approvedOnlyQuery) === approvedOnlyValue;
}

/** Where the register's approved switch leads: to the other of its two views. */
export function approvedSwitchHrefOf(projectId: string, isApprovedOnly: boolean): string {
	const registerHref = documentsHrefOf(projectId);
	return isApprovedOnly ? registerHref : `${registerHref}?${approvedOnlyQuery}=${approvedOnlyValue}`;
}
