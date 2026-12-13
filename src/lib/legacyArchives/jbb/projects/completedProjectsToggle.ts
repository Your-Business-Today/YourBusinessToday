import { archiveHref } from '../jbbArchiveSite';

const completedQuery = { name: 'completed', shown: 'shown' } as const;

/** Whether the projects list was asked to show the finished projects beside the live ones. */
export function isShowingCompleted(url: URL): boolean {
	return url.searchParams.get(completedQuery.name) === completedQuery.shown;
}

/** The link that shows the finished projects, or hides them again once they are shown. */
export function completedToggleOf(isShowing: boolean): { href: string; label: string } {
	const projectsHref = archiveHref('/projects');
	if (isShowing) return { href: projectsHref, label: 'Hide completed' };
	return { href: `${projectsHref}?${completedQuery.name}=${completedQuery.shown}`, label: 'Show completed' };
}
