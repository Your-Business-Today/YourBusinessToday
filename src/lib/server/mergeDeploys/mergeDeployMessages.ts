import type { FinishedRun } from '$lib/data/mainRun';
import type { Project } from '$lib/server/projects/projectRecord';
import type { MergeDeploy } from './mergeDeploy';

export function awaitingDeployMessage(merged: string, project: Project): string {
	return `${merged}. This task is done once its checks on ${project.defaultBranch} pass.`;
}

const keptOpen = 'but its lifecycle says parts are still left, so this task stays open in its place in the queue.';

export function stagingMergeMessage(merged: string, project: Project): string {
	return `${merged}, so this task is done. It goes live when staging is promoted to ${project.defaultBranch}.`;
}

export function stagedPartMessage(merged: string, project: Project): string {
	return `${merged}. That part goes live when staging is promoted to ${project.defaultBranch}, ${keptOpen}`;
}

export function mergedPartMessage(merged: string): string {
	return `${merged}, so that part is done, ${keptOpen}`;
}

export function livePartMessage(project: Project): string {
	return `Its checks on ${project.defaultBranch} passed, so that part is live, ${keptOpen}`;
}

export function promotedLiveMessage(project: Project, promotionUrl: string): string {
	return `Staging was promoted to ${project.defaultBranch} (${promotionUrl}), so this task\u2019s work is live.`;
}

export function promotedDeployingMessage(project: Project, promotionUrl: string): string {
	return `Staging was promoted to ${project.defaultBranch} (${promotionUrl}). This task\u2019s work is live once the deploy\u2019s checks there pass.`;
}

export function promotionPublishedMessage(project: Project, promotionUrl: string): string {
	return `The deploy of staging to ${project.defaultBranch} (${promotionUrl}) has finished and its checks passed, so this task\u2019s work is live.`;
}

export function promotedBeforeRecordedMessage(project: Project): string {
	return `Staging had already been promoted to ${project.defaultBranch} when this pull request was recorded, so this task’s work is live.`;
}

export function liveMessage(project: Project): string {
	return `Its checks on ${project.defaultBranch} passed, so its work is live and this task is done.`;
}

export function failedDeployMessage(project: Project, merge: MergeDeploy, run: FinishedRun): string {
	return [
		`${run.checkName} failed on ${project.defaultBranch} for this task's merge (${merge.pullRequestUrl}).`,
		'',
		`- The run: ${run.runUrl}`,
		'- The task stays open until it passes there: fix it forward on this task.'
	].join('\n');
}
