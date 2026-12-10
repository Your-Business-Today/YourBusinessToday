import type { ProjectStatus } from '$lib/data/projectStatus';
import type { Project } from '$lib/server/projects/projectRecord';

const statusesWithLiveWork: ProjectStatus[] = ['building', 'testing', 'maintenance'];

/** Whether a project has a site people use and is still being built or looked after: a client's portal in service. */
export function hasLiveSite(project: Project): boolean {
	const hasSiteAddress = project.environmentUrl !== '';
	return hasSiteAddress && statusesWithLiveWork.includes(project.status);
}
