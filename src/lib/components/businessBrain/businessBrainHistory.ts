const lineClasses = 'flex min-w-0 flex-col gap-0.5 px-6 py-3 text-sm transition hover:bg-raised';
const shownLineClasses = `${lineClasses} bg-raised text-positive`;
const otherLineClasses = `${lineClasses} text-ink`;

/** A line of a page's history, marked when it is the version being read. */
export function historyLineClasses(isShown: boolean): string {
	if (isShown) return shownLineClasses;
	return otherLineClasses;
}
