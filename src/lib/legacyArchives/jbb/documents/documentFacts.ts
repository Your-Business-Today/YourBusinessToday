import { keptDateOf } from '../variations/variationReadings';
import type { ArchivedDocument } from './archivedDocument';
import { DocumentWords } from './documentWords';

/** The document page's heading facts: its code, latest approved revision, folder and when it was added. */
export function documentFactsOf(document: ArchivedDocument, folderPath: string): { label: string; value: string }[] {
	return [
		{ label: 'Code', value: document.code === '' ? DocumentWords.blank : document.code },
		{ label: 'Latest approved', value: document.approvedText ?? DocumentWords.noneApprovedYet },
		{ label: 'Folder', value: folderPath },
		{ label: 'Added', value: keptDateOf(document.createdAt) }
	];
}
