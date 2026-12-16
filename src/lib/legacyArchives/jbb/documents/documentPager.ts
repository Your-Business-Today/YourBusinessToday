import type { ArchivedDocument } from './archivedDocument';

/** The detail page's Previous and Next through the register, and where this document stands in it. */
export type DocumentPager = { previousHref: string | null; nextHref: string | null; positionText: string | null };

/** The pager for one document among the register's documents, in register order. */
export function documentPagerOf(documents: ArchivedDocument[], documentId: string): DocumentPager {
	const index = documents.findIndex((document) => document.documentId === documentId);
	if (index < 0) return { previousHref: null, nextHref: null, positionText: null };
	return {
		previousHref: documents[index - 1]?.href ?? null,
		nextHref: documents[index + 1]?.href ?? null,
		positionText: `${index + 1} of ${documents.length}`
	};
}
