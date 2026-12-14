import type { ArchivedProject } from '../projects/archivedProject';

const allProjectsKey = 'all';

/** The register's project filter as tabs: every project first, then each project that holds a certificate. */
export function certificateFilterTabsOf(projects: ArchivedProject[]) {
	const everyProject = { key: allProjectsKey, label: 'All projects', count: null, href: '?' };
	const eachProject = projects.map(({ projectId, reference }) => ({ key: projectId, label: reference, count: null, href: `?project=${projectId}` }));
	return [everyProject, ...eachProject];
}

/** Which tab the asked project lights: the project, else every project. */
export function certificateFilterKeyOf(askedProject: string | null): string {
	return askedProject ?? allProjectsKey;
}
