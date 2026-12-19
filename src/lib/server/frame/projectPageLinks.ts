import { organisationHref, organisationPages } from '$lib/components/organisations/organisationPages';
import { portalProjectPath } from '$lib/portal/portalPaths';
import { businessesLabel, businessesPath } from '$lib/data/businessProfiles/businessesPages';
import { skillSwapsLabel, skillSwapsPath } from '$lib/data/skillSwaps/skillSwapPages';
import type { FrameLink } from '$lib/components/frame/frameGroups';
import type { PickOrganisation } from './pickOrganisations';

const overviewLabel = 'Overview';
const projectsLabel = 'Projects';
const tasksLabel = 'Tasks';
const documentsLabel = 'Documents';
const inboxLabel = 'Inbox';
const mailboxesLabel = 'Mailboxes';
const callsLabel = 'Calls';
const profileLabel = 'Business profile';
const portalHomeLabel = 'Home';
const projectsPath = '/projects';

/**
 * The picked organisation's own pages in the side bar: its overview, then its projects, the team's tasks
 * across them, its own documents, the mail sent to its address, the mailboxes its Claude triages and the calls on its phone lines for the people on it, its business profile, the finder for other businesses, and the picked project's progress for a client company reached only at the portal.
 */
export function organisationPageLinksFor(organisation: PickOrganisation, pickedProjectId: string | null): FrameLink[] {
	const { organisationId, portalClientId } = organisation;
	if (portalClientId !== null) return portalProjectLinksFor(pickedProjectId);
	if (organisationId === null) return [];
	return [
		{ href: organisationHref(organisationId), label: overviewLabel, icon: 'layoutDashboard' },
		{ href: projectsPath, label: projectsLabel, icon: 'folderKanban', group: 'work' },
		{ href: organisationHref(organisationId, organisationPages.taskManagement), label: tasksLabel, icon: 'listChecks', group: 'work' },
		{ href: organisationHref(organisationId, organisationPages.documents), label: documentsLabel, icon: 'fileText', group: 'work' },
		{ href: organisationHref(organisationId, organisationPages.inbox), label: inboxLabel, icon: 'inbox', group: 'work' },
		{ href: organisationHref(organisationId, organisationPages.mailboxes), label: mailboxesLabel, icon: 'mail', group: 'work' },
		{ href: organisationHref(organisationId, organisationPages.calls), label: callsLabel, icon: 'phone', group: 'work' },
		{ href: organisationHref(organisationId, organisationPages.profile), label: profileLabel, icon: 'briefcase', group: 'work' },
		{ href: businessesPath, label: businessesLabel, icon: 'handshake', group: 'work' },
		{ href: skillSwapsPath, label: skillSwapsLabel, icon: 'refresh', group: 'work' }
	];
}

/** An organisation opens on its projects; a client company at the portal on its picked project. */
export function organisationHomePathFor(organisation: PickOrganisation, pickedProjectId: string | null): string | null {
	if (organisation.portalClientId === null) return projectsPath;
	return portalProjectLinksFor(pickedProjectId)[0]?.href ?? null;
}

function portalProjectLinksFor(projectId: string | null): FrameLink[] {
	if (projectId === null) return [];
	return [{ href: portalProjectPath(projectId), label: portalHomeLabel, icon: 'house' }];
}
