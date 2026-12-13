import type { SupabaseClient } from '@supabase/supabase-js';
import { deployOnMergeStart } from '$lib/data/deployStart';
import { isProjectClosed } from '$lib/data/projectStatus';
import { isStagingBranch } from '$lib/data/stagingBranch';
import { ukClockAt, type UkClock } from '$lib/data/ukClock';
import { findProjectsByRepository } from '$lib/server/deploys/findProjectsByRepository';
import { pullRequestChanges, type PullRequestEvent } from '$lib/server/deploys/readPullRequestEvent';
import { getTasksForProject } from '$lib/server/projects/getTasksForProject';
import { promoteStaging, type Promotion, type PromotionRequest } from './promoteStaging';
import { raiseConflictTaskOnce } from './raiseConflictTask';
import { recordMergeDeploy } from './recordDeployWindow';
import type { Project } from '$lib/server/projects/projectRecord';

export type MergeDeployRun = Promotion & { projectId: string; projectName: string };

/** GitHub's words when a promotion is opened a moment after another merge opened one, so the second can be carried by the first. */
const promotionAlreadyOpen = 'already exists';

/**
 * A merge into staging on a project set to deploy on merge starts the same promotion Deploy now runs. While that
 * promotion's pull request is open, a further merge finds and reuses it, so merges close together go out as one.
 */
export async function deployMergedStaging(supabase: SupabaseClient, pullRequest: PullRequestEvent): Promise<MergeDeployRun[]> {
	if (pullRequest.change !== pullRequestChanges.merged) return [];
	const projects = await findProjectsByRepository(supabase, pullRequest.repositoryUrl);
	const runs: MergeDeployRun[] = [];
	for (const project of projectsDeployingOnMerge(pullRequest, projects)) runs.push(await deployOnMerge(supabase, project));
	return runs;
}

/** The projects a merge promotes: set to deploy on merge, not closed, and the merge landed on their staging branch. */
export function projectsDeployingOnMerge(pullRequest: PullRequestEvent, projects: Project[]): Project[] {
	return projects.filter((project) => project.deploysOnMerge && !isProjectClosed(project) && isMergeIntoStaging(pullRequest, project));
}

function isMergeIntoStaging(pullRequest: PullRequestEvent, project: Project): boolean {
	return isStagingBranch(pullRequest.baseBranch, project.defaultBranch);
}

async function deployOnMerge(supabase: SupabaseClient, project: Project): Promise<MergeDeployRun> {
	const clock = ukClockAt(new Date());
	const tasks = await getTasksForProject(supabase, project.id);
	const promotion = await promoteIntoOneOpenPromotion(project, clock, { start: deployOnMergeStart, tasks });
	await recordMergeDeploy(supabase, project.id, clock.date, promotion);
	await raiseConflictTaskOnce(supabase, project, promotion, tasks);
	return { projectId: project.id, projectName: project.name, ...promotion };
}

/** Two merges heard at the same moment can both find no promotion open; the second is refused, so it looks again and reuses the first. */
export async function promoteIntoOneOpenPromotion(project: Project, clock: UkClock, request: PromotionRequest): Promise<Promotion> {
	const promotion = await promoteStaging(project, clock, request);
	if (!promotion.note.includes(promotionAlreadyOpen)) return promotion;
	return promoteStaging(project, clock, request);
}
