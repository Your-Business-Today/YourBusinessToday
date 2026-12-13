import { projectHref, projectSegments } from './projectAddresses';
import { projectPages, type ProjectPageLink } from './projectPages';

const legacyDataLabel = 'Legacy data';

/** A project's top tabs with Legacy data added when it keeps the archive of a shut-down system; unchanged otherwise. */
export function withLegacyDataPage(links: ProjectPageLink[], projectId: string, holdsLegacyArchive: boolean): ProjectPageLink[] {
	if (!holdsLegacyArchive) return links;
	const legacyData = { key: projectPages.legacyData, label: legacyDataLabel, href: projectHref(projectId, projectSegments.legacyData) };
	return [...links, legacyData];
}
