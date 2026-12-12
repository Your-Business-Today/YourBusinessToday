import type { SitePage } from './pagesOfTheSite';

/**
 * A file drawn by this many pages or fewer belongs to those pages, and changing it changes them. One drawn by more is
 * the site's own, a widget or a helper: every agreed page is looked at on every run, so a change to it is still seen.
 */
export const mostPagesAFileBelongsTo = 3;

/** The routes of the pages a set of changed files changes, in the order the site lists them. */
export function pagesChangedBy(changedFiles: string[], pages: SitePage[]): string[] {
	const changedRoutes = new Set(changedFiles.flatMap((file) => routesOwning(file, pages)));
	return pages.map(({ route }) => route).filter((route) => changedRoutes.has(route));
}

function routesOwning(file: string, pages: SitePage[]): string[] {
	const drawnBy = pages.filter(({ files }) => files.has(file));
	return drawnBy.length > mostPagesAFileBelongsTo ? [] : drawnBy.map(({ route }) => route);
}

/** One sentence for each changed page that has no agreement, so its build cannot merge unseen. */
export function changedWithNoAgreement(changedRoutes: string[], agreedRoutes: string[]): string[] {
	const unagreed = changedRoutes.filter((route) => !agreedRoutes.includes(route));
	return unagreed.map(
		(route) =>
			`This work changes the page ${route}, and nothing was agreed about it: add its agreement to src/lib/tests/pageChecks/agreements, with made-up data, so it is opened and looked at.`
	);
}
