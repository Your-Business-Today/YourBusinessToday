import { archiveHref } from '../jbbArchiveSite';

/** The forms pages the archive keeps, as the portal's tabs named them. */
export const formSectionKeys = ['received', 'sent', 'folders'] as const;

/** One of the kept forms pages. */
export type FormSection = (typeof formSectionKeys)[number];

const sectionLabels: Record<FormSection, string> = { received: 'Received', sent: 'Sent out', folders: 'Folders' };
const sectionPaths: Record<FormSection, string> = { received: '/forms', sent: '/forms/sent', folders: '/forms/folders' };

/** The tabs across the forms pages. */
export function formSectionTabsOf() {
	return formSectionKeys.map((key) => ({ key, label: sectionLabels[key], count: null, href: archiveHref(sectionPaths[key]) }));
}

/** The address of one received form in the archive. */
export const submissionHrefOf = (submissionId: string): string => archiveHref(`/forms/received/${submissionId}`);
