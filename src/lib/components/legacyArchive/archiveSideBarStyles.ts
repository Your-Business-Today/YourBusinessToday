/** The look of a link in the archive's side bar. */
export const archiveLinkClasses = 'block truncate rounded border-l-[3px] px-3 py-2 text-sm hover:bg-raised hover:text-ink';

/** The current page's link stands out; the others stay quiet. */
export const archiveLinkTone = (isCurrent: boolean): string =>
	isCurrent ? 'border-action bg-page font-semibold text-ink' : 'border-transparent text-ink-subtle';
