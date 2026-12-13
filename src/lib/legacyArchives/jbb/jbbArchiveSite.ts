import { companyDetails } from '$lib/data/companyDetails';

const hostName = `jbb-archive.${companyDetails.websiteHost}`;
const archiveSection = '/archive';
const homePath = `${archiveSection}/jbb`;
const pathSeparator = '/';
const querySeparator = '?';

/** The pages the archive's address passes to the rest of the site: signing in and out, the second step, the terms and the contact page. */
const sectionsServedAsTheSiteServesThem = new Set(['account', 'auth', 'api', 'terms', 'contact', 'privacy']);

/** The Jewel Bespoke Build portal's archive, read at its own address by the people on its project in Your Business Today. */
export const jbbArchiveSite = {
	hostName,
	origin: `https://${hostName}`,
	homePath,
	portalName: 'Jewel Bespoke Build portal',
	projectName: 'Jewel Bespoke Build Portal',
	projectId: '29c7b712-da53-4729-9f93-0bdf2da04c2d'
};

export function isAtJbbArchiveAddress(url: URL): boolean {
	return url.hostname === jbbArchiveSite.hostName;
}

/** Whether the address is a page of a legacy archive. */
export const isArchivePage = (url: URL): boolean => isArchivePath(url.pathname);

/** A page of a legacy archive; a path may carry its query. */
export function isArchivePath(path: string | null): boolean {
	if (path === null) return false;
	const [pathname] = path.split(querySeparator);
	return pathname === archiveSection || pathname.startsWith(`${archiveSection}${pathSeparator}`);
}

/** The archive's page for an address asked for at the archive's own host, with the old portal's path kept; null for anything the site serves itself. */
export function archivePageInsteadOf(url: URL): string | null {
	if (!isAtJbbArchiveAddress(url) || isArchivePath(url.pathname)) return null;
	const [section] = url.pathname.split(pathSeparator).filter(Boolean);
	if (sectionsServedAsTheSiteServesThem.has(section)) return null;
	const portalPath = url.pathname === pathSeparator ? '' : url.pathname;
	return `${homePath}${portalPath}${url.search}`;
}

/** The archive's page that shows what the old portal showed at a path of its own. */
export function archiveHref(portalPath: string): string {
	return `${homePath}${portalPath}`;
}

/** The old portal's path an archive page stands for: the page's path with the archive's home taken off. */
export function portalPathOf(archivePathname: string): string {
	if (!archivePathname.startsWith(homePath)) return archivePathname;
	return archivePathname.slice(homePath.length) || pathSeparator;
}
