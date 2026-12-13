import { projectTypeKeys } from '$lib/data/projectTypes/projectType';
import type { Project } from '$lib/server/projects/projectRecord';

/** Whether the project is a customer portal: the portal skills are expected on these alone. */
export function isCustomerPortal(project: Project): boolean {
	return project.projectType === projectTypeKeys.customerPortal;
}
