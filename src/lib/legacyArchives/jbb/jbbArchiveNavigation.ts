import { jbbArchiveFolders, projectPlaceholder, type ArchiveRow } from './jbbArchiveFolders';
import { archiveHref, portalPathOf } from './jbbArchiveSite';

/** One link of the archive's side bar, and whether it is the page being read. */
export type ArchiveLink = { label: string; href: string; isCurrent: boolean };

/** One folder of the archive's side bar with the links it holds for the page being read. */
export type ArchiveNavigationFolder = { label: string; links: ArchiveLink[] };

const projectsPortalPath = '/projects';
const projectsLabel = 'Projects';
const pathSeparator = '/';

/** The old portal's project an archive page is about, from its path `/projects/{id}/…`; null for a page about no one project. */
export function projectIdInPortalPath(portalPath: string): string | null {
	const [section, projectId] = portalPath.split(pathSeparator).filter(Boolean);
	if (`${pathSeparator}${section}` !== projectsPortalPath || projectId === undefined) return null;
	return projectId;
}

/**
 * The archive's side bar for the page at a path: the old portal's folders, each project row pointing at the project
 * being read, and the project rows left out until one is picked from Projects, as the portal's project picker did.
 */
export function archiveNavigationFor(archivePathname: string): ArchiveNavigationFolder[] {
	const portalPath = portalPathOf(archivePathname);
	const projectId = projectIdInPortalPath(portalPath);
	const linkFor = (row: ArchiveRow) => archiveLink(row.label, row.portalPath.replace(projectPlaceholder, projectId ?? ''), portalPath);
	const isReachable = (row: ArchiveRow) => projectId !== null || !row.portalPath.includes(projectPlaceholder);
	const folders = jbbArchiveFolders.map(({ label, rows }) => ({ label, links: rows.filter(isReachable).map(linkFor) }));
	const [projectFolder, ...otherFolders] = folders;
	const projectsLink = { ...archiveLink(projectsLabel, projectsPortalPath, portalPath), isCurrent: portalPath === projectsPortalPath };
	const withProjects = { ...projectFolder, links: [projectsLink, ...projectFolder.links] };
	return [withProjects, ...otherFolders].filter(({ links }) => links.length > 0);
}

function archiveLink(label: string, rowPortalPath: string, portalPath: string): ArchiveLink {
	const isCurrent = portalPath === rowPortalPath || portalPath.startsWith(`${rowPortalPath}${pathSeparator}`);
	return { label, href: archiveHref(rowPortalPath), isCurrent };
}
