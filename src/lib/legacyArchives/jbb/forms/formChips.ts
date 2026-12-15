import { tabNamedIn } from '$lib/components/workspace/tabOfAddress';
import { archiveHref } from '../jbbArchiveSite';
import type { ArchivedFormSubmission } from './formSubmissions';

/** The received list's three chips, as the portal named them. */
export const formChipKeys = ['to-handle', 'handled', 'everything'] as const;

/** One of the received list's chips. */
export type FormChip = (typeof formChipKeys)[number];

const showQuery = 'show';
const folderQuery = 'folder';
const defaultChip: FormChip = 'to-handle';
const chipLabels: Record<FormChip, string> = { 'to-handle': 'To handle', handled: 'Handled', everything: 'Everything' };
const chipTests: Record<FormChip, (submission: ArchivedFormSubmission) => boolean> = {
	'to-handle': (submission) => submission.isToHandle,
	handled: (submission) => !submission.isToHandle && !submission.isDestroyed,
	everything: () => true
};

/** The chip the address asks for, To handle when it names none. */
export const formChipAskedFor = (url: URL): FormChip => tabNamedIn(url, showQuery, formChipKeys, defaultChip);

/** The folder the address narrows the list to; none when it names none. */
export const formFolderAskedFor = (url: URL): string => url.searchParams.get(folderQuery) ?? '';

/** The submissions the chip and the folder keep. */
export function submissionsShownFor(submissions: ArchivedFormSubmission[], chip: FormChip, folderId: string): ArchivedFormSubmission[] {
	const inFolder = submissions.filter((submission) => folderId === '' || submission.folderId === folderId);
	return inFolder.filter(chipTests[chip]);
}

/** The address of the received list, on a chip and in a folder. */
export function receivedHrefOf(chip: FormChip, folderId: string): string {
	const query = new URLSearchParams();
	if (chip !== defaultChip) query.set(showQuery, chip);
	if (folderId !== '') query.set(folderQuery, folderId);
	const search = query.toString();
	return archiveHref(search === '' ? '/forms' : `/forms?${search}`);
}

/** The chips with their counts, each keeping the folder the list is narrowed to. */
export function formChipTabsOf(submissions: ArchivedFormSubmission[], folderId: string) {
	return formChipKeys.map((key) => ({
		key,
		label: chipLabels[key],
		count: submissionsShownFor(submissions, key, folderId).length,
		href: receivedHrefOf(key, folderId)
	}));
}
