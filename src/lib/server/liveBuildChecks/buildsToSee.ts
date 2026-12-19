import type { SupabaseClient } from '@supabase/supabase-js';
import { daysABuildWaitsToBeSeen } from '$lib/data/liveBuildChecks/buildSeenRules';
import { departments } from '$lib/data/department';

export const liveBuildChecksTable = 'live_build_checks';

/** A build that went live and that nobody has seen working since: what a check of the live site needs to look for. */
export type BuildToSee = { taskId: string; goalId: string | null; title: string; story: string; details: string; wentLiveAt: string };

type GoingLive = { taskId: string; wentLiveAt: string };

const millisecondsInADay = 86_400_000;
const liveBuildColumns = 'id, goal_id, title, details, live_at, is_user_story, story_role, story_want, story_benefit';

function storyOf(row: Record<string, unknown>): string {
	if (row.is_user_story !== true) return '';
	return `As ${row.story_role}, I want ${row.story_want}, so that ${row.story_benefit}.`;
}

function buildOf(row: Record<string, unknown>): BuildToSee {
	return {
		taskId: row.id as string,
		goalId: (row.goal_id as string) ?? null,
		title: row.title as string,
		story: storyOf(row),
		details: (row.details as string) ?? '',
		wentLiveAt: row.live_at as string
	};
}

function isSameGoingLive(build: BuildToSee, seen: GoingLive): boolean {
	const isSameTask = seen.taskId === build.taskId;
	return isSameTask && new Date(seen.wentLiveAt).getTime() === new Date(build.wentLiveAt).getTime();
}

/** The builds no check has been recorded for since they last went live: one that goes live again is to be seen again. */
export function buildsStillToSee(liveBuilds: BuildToSee[], seen: GoingLive[]): BuildToSee[] {
	return liveBuilds.filter((build) => !seen.some((goingLive) => isSameGoingLive(build, goingLive)));
}

async function findRecentlyLiveBuilds(service: SupabaseClient, projectId: string, now: Date): Promise<BuildToSee[]> {
	const earliestLiveAt = new Date(now.getTime() - daysABuildWaitsToBeSeen * millisecondsInADay).toISOString();
	const { data, error } = await service
		.from('tasks')
		.select(liveBuildColumns)
		.eq('project_id', projectId)
		.eq('department', departments.development)
		.gte('live_at', earliestLiveAt)
		.order('live_at', { ascending: true });
	if (error !== null) throw error;
	return data.map(buildOf);
}

/** The project's development tasks that went live in the waiting days and have not been seen working since. */
export async function findBuildsToSee(service: SupabaseClient, projectId: string, now: Date): Promise<BuildToSee[]> {
	const liveBuilds = await findRecentlyLiveBuilds(service, projectId, now);
	if (liveBuilds.length === 0) return [];
	const taskIds = liveBuilds.map((build) => build.taskId);
	const { data, error } = await service.from(liveBuildChecksTable).select('task_id, live_at').in('task_id', taskIds);
	if (error !== null) throw error;
	const seen = data.map((row) => ({ taskId: row.task_id as string, wentLiveAt: row.live_at as string }));
	return buildsStillToSee(liveBuilds, seen);
}
