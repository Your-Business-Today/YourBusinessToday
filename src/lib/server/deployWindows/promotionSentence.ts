import { deployWindowOutcomes } from '$lib/data/deployWindow';
import { isProjectClosed } from '$lib/data/projectStatus';
import type { Promotion } from './promoteStaging';
import type { Project } from '$lib/server/projects/projectRecord';

export const noRepositoryToDeploy = 'This project has no repository recorded, so there is nothing to deploy.';

export const closedProjectNotDeployed = 'This project is closed: its system has been shut down, so nothing of it is deployed.';

/** Why Deploy now is refused for the project, or null when it may be deployed. */
export function deployRefusalFor(project: Project): string | null {
	if (isProjectClosed(project)) return closedProjectNotDeployed;
	if (project.repositoryUrl === '') return noRepositoryToDeploy;
	return null;
}

/** What a promotion did, as one sentence for the person who asked for it. */
export function describePromotion(promotion: Promotion): string {
	if (promotion.outcome === deployWindowOutcomes.opened) return `Opened ${promotion.pullRequestUrl}. ${promotion.note}`;
	if (promotion.outcome === deployWindowOutcomes.reused) return `${promotion.pullRequestUrl} was already open. ${promotion.note}`;
	return promotion.note;
}
