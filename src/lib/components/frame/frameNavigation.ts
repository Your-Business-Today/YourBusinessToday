import {
	accountLinksFor,
	adminLink,
	canSeeOrganisations,
	organisationsLink,
	projectsLink,
	type NavigationAccess,
	type NavigationLink
} from '$lib/components/site/siteNavigation';
import {
	portalBillingPath,
	portalBrainPath,
	portalConnectPath,
	portalContractPath,
	portalHomePath,
	portalPeoplePath,
	portalWorkflowMapPath
} from '$lib/portal/portalPaths';
import { everySalesFrameLink, salesJourneyFrameLinks } from './salesJourneyLinks';
import { ideasLabel, ideasPath } from '$lib/data/ideas/ideasPage';
import { waitingOnYouLabel, waitingOnYouPath } from '$lib/data/waitingOnYou';
import { myBoardLabel, myBoardPath } from '$lib/data/boardStanding';
import type { FrameLink } from './frameGroups';
import type { SalesJourneyCounts } from '$lib/data/salesJourney';

/** What a signed-in person may open, as the site's layout reads it. */
export type FrameAccess = {
	isStaff: boolean;
	isAdmin: boolean;
	hasOrganisations: boolean;
	isPortalAccount: boolean;
	isPortalAdministrator: boolean;
};

const portalLinks: FrameLink[] = [
	{ href: portalHomePath, label: 'Your projects', icon: 'folderKanban' },
	{ href: portalBrainPath, label: 'Your business brain', icon: 'brain' },
	{ href: portalWorkflowMapPath, label: 'Your workflow map', icon: 'route' },
	{ href: portalBillingPath, label: 'Billing', icon: 'creditCard' },
	{ href: portalContractPath, label: 'Your contract', icon: 'fileText' },
	{ href: portalConnectPath, label: 'Connect your Claude', icon: 'plug' }
];

const portalPeopleLink: FrameLink = { href: portalPeoplePath, label: 'People', icon: 'users' };

const workProjectsLink: FrameLink = { ...projectsLink, icon: 'folderKanban', group: 'work' };

const waitingOnYouLink: FrameLink = { href: waitingOnYouPath, label: waitingOnYouLabel, icon: 'listChecks', group: 'work' };

const myBoardLink: FrameLink = { href: myBoardPath, label: myBoardLabel, icon: 'layoutDashboard', group: 'work' };

const ideasLink: FrameLink = { href: ideasPath, label: ideasLabel, icon: 'lightbulb', group: 'work' };

const workLinks: FrameLink[] = [workProjectsLink, myBoardLink, waitingOnYouLink];

/** Ideas, the stage before a project, are kept by Your Business Today's staff, so only they are offered the page. */
const staffWorkLinks: FrameLink[] = [workProjectsLink, myBoardLink, ideasLink, waitingOnYouLink];

/**
 * The side bar's links beyond the picked organisation's own: work inside an organisation, and nothing above one.
 * The sales journey is listed only to staff, and only where the picked organisation has Sales switched on.
 */
export function frameLinksFor(
	access: FrameAccess,
	isSalesSwitchedOn: boolean,
	salesJourneyCounts: SalesJourneyCounts | null = null
): FrameLink[] {
	if (access.isPortalAccount) return portalLinksFor(access.isPortalAdministrator);
	const { isStaff } = siteAccessOf(access);
	if (!isStaff) return workLinks;
	if (!isSalesSwitchedOn) return staffWorkLinks;
	return [...staffWorkLinks, ...salesJourneyFrameLinks(salesJourneyCounts)];
}

/** The sales pages that head their own page for staff wherever the side bar leaves them out; nobody else has any. */
export function salesHeadingsFor(access: FrameAccess): FrameLink[] {
	const { isStaff } = siteAccessOf(access);
	if (access.isPortalAccount || !isStaff) return [];
	return everySalesFrameLink;
}

/** The top-right menu's links: what sits above any one organisation, and the person's own account. */
export function frameMenuLinksFor(access: FrameAccess): NavigationLink[] {
	if (access.isPortalAccount) return [];
	const siteAccess = siteAccessOf(access);
	const organisationLinks = canSeeOrganisations(siteAccess) ? [organisationsLink] : [];
	const adminLinks = siteAccess.isAdmin ? [adminLink] : [];
	return [...organisationLinks, ...adminLinks, ...accountLinksFor(siteAccess)];
}

function portalLinksFor(isPortalAdministrator: boolean): FrameLink[] {
	if (!isPortalAdministrator) return portalLinks;
	return [...portalLinks, portalPeopleLink];
}

function siteAccessOf(access: FrameAccess): NavigationAccess {
	return {
		isSignedIn: true,
		isStaff: access.isStaff || access.isAdmin,
		isAdmin: access.isAdmin,
		hasOrganisations: access.hasOrganisations
	};
}
