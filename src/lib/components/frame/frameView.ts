import { frameLinksFor, frameMenuLinksFor, salesHeadingsFor, type FrameAccess } from './frameNavigation';
import { holdsSalesModule, listedModuleLinks } from './moduleFolders';
import { deepestLinkAt } from './deepestLink';
import { frameSectionsOf, type FrameLink, type FrameSection } from './frameGroups';
import { frameTrailTo, type FrameTrail, type OpenProject } from './frameTrail';
import { portalHomePath } from '$lib/portal/portalPaths';
import type { FramePicks } from './framePicks';
import type { NavigationLink } from '$lib/components/site/siteNavigation';
import type { SalesJourneyCounts } from '$lib/data/salesJourney';

/**
 * What the frame shows round one page: the side bar's links and the folders they sit in, the top-right menu's
 * links, the one the page sits under, and the top bar's trail.
 */
export type FrameView = {
	links: NavigationLink[];
	sections: FrameSection[];
	menuLinks: NavigationLink[];
	currentHref: string | null;
	trail: FrameTrail;
	homePath: string;
	signOutPath: string;
};

const siteHomePath = '/';
const siteSignOutPath = '/account?/signOut';
const portalSignOutPath = `${portalHomePath}?/signOut`;
const notificationsHeading: NavigationLink = { href: '/notifications', label: 'Notifications' };

/** The picked organisation's own pages and modules come first, then the work inside it, each once; what sits above an organisation is the menu's. */
export function frameViewFor(
	access: FrameAccess,
	url: URL,
	picks: FramePicks | null,
	openProject: OpenProject | null = null,
	salesJourneyCounts: SalesJourneyCounts | null = null
): FrameView {
	const { pathname } = url;
	const moduleLinks = picks?.moduleLinks ?? [];
	const pickedLinks = picks === null ? [] : [...picks.organisationLinks, ...listedModuleLinks(moduleLinks)];
	const links = eachHrefOnce([...pickedLinks, ...frameLinksFor(access, holdsSalesModule(moduleLinks), salesJourneyCounts)]);
	const menuLinks = frameMenuLinksFor(access);
	const headingsOutsideTheSideBar = [...menuLinks, ...salesHeadingsFor(access), notificationsHeading];
	const currentLink = deepestLinkAt([...links, ...headingsOutsideTheSideBar], pathname);
	return {
		links,
		sections: frameSectionsOf(links),
		menuLinks,
		currentHref: currentLink?.href ?? null,
		trail: frameTrailTo(currentLink, picks, openProject),
		homePath: picks?.homePath ?? defaultHomePathFor(access),
		signOutPath: access.isPortalAccount ? portalSignOutPath : siteSignOutPath
	};
}

function defaultHomePathFor(access: FrameAccess): string {
	return access.isPortalAccount ? portalHomePath : siteHomePath;
}

function eachHrefOnce(links: FrameLink[]): FrameLink[] {
	return links.filter((link, index) => links.findIndex(({ href }) => href === link.href) === index);
}
