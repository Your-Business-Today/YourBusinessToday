import { isBugTitle } from '$lib/data/developmentKind';
import type { ProjectStatus } from '$lib/data/projectStatus';

/** The statuses of a product still in service: one on hold, complete or closed is given no shared FIX. */
export const statusesTakingSharedFixes: ProjectStatus[] = ['scoping', 'building', 'testing', 'maintenance'];

/** One FIX of a shared fault, on one product of the type, and where it stands. */
export type SharedFixSibling = { taskId: string; title: string; status: string; projectId: string; projectName: string };

export const sharedFixNeedsBug = 'Only a bug, titled "FIX: <what is wrong>", is raised on every product of a type.';
export const sharedFixNeedsType = 'The project has no type, so there are no other products to raise the FIX on. Give it a type with update_project_details first.';
export const sharedFixNotSubtask = 'A shared FIX is raised at the top of each product’s backlog, never as a subtask.';

/** Why a raising cannot be shared across its type, or null when it can. */
export function sharedFixRefusal(project: { projectType: string | null }, seed: { title: string; parentTaskId: string | null }): string | null {
	if (!isBugTitle(seed.title)) return sharedFixNeedsBug;
	if (seed.parentTaskId !== null) return sharedFixNotSubtask;
	if (project.projectType === null) return sharedFixNeedsType;
	return null;
}

/** The details each sibling FIX carries: the fault as raised, then where this copy of it is to be fixed. */
export function siblingFixDetails(details: string, product: { name: string; repositoryUrl: string }, typeName: string): string {
	const repository = product.repositoryUrl === '' ? 'no repository recorded yet' : product.repositoryUrl;
	const where = `Shared fault: the same FIX was raised on every ${typeName.toLowerCase()} at once. This one is fixed in ${product.name}'s own repository: ${repository}.`;
	return details === '' ? where : `${details}\n\n${where}`;
}
