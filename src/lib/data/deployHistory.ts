import type { StagingDates } from './stagedTasks';

/**
 * One promotion of staging: the moment it went live, every task it carried, and how many fixes were raised on the
 * project after it and before the next deploy, which is how much putting right it needed once people used it.
 */
export type Deploy<Task> = { liveAt: string; tasks: Task[]; fixesRaisedAfterwards: number };

export const recentDeployCount = 10;

const oneTask = 1;
const oneFix = 1;

/**
 * The deploys that carried the tasks, newest first. A promotion marks every task it carries live at the same
 * moment, so the tasks sharing a live moment are the ones that went live together. Each fix raised on the project
 * counts against the latest deploy before it was raised.
 */
export function deployHistoryOf<Task extends StagingDates>(tasks: Task[], fixesRaisedAt: string[]): Deploy<Task>[] {
	const tasksByLiveAt = new Map<string, Task[]>();
	for (const task of tasks) {
		if (task.liveAt === null) continue;
		const carried = tasksByLiveAt.get(task.liveAt) ?? [];
		tasksByLiveAt.set(task.liveAt, [...carried, task]);
	}
	const deploys = [...tasksByLiveAt].map(([liveAt, carried]) => ({ liveAt, tasks: carried, fixesRaisedAfterwards: 0 }));
	return withFixesCounted(deploys.sort(byLatestDeploy), fixesRaisedAt);
}

function withFixesCounted<Task>(newestFirst: Deploy<Task>[], fixesRaisedAt: string[]): Deploy<Task>[] {
	const raisedAt = fixesRaisedAt.map((raised) => Date.parse(raised));
	return newestFirst.map((deploy, index) => {
		const wentLive = Date.parse(deploy.liveAt);
		const nextWentLive = index === 0 ? Infinity : Date.parse(newestFirst[index - 1].liveAt);
		const fixesRaisedAfterwards = raisedAt.filter((raised) => raised >= wentLive && raised < nextWentLive).length;
		return { ...deploy, fixesRaisedAfterwards };
	});
}

function byLatestDeploy<Task>(first: Deploy<Task>, second: Deploy<Task>): number {
	return Date.parse(second.liveAt) - Date.parse(first.liveAt);
}

/** How many tasks a deploy carried, as a phrase: "1 task", "3 tasks". */
export function carriedTaskPhrase<Task>(carriedTasks: Task[]): string {
	const taskCount = carriedTasks.length;
	if (taskCount === oneTask) return '1 task';
	return `${taskCount} tasks`;
}

/** How many fixes a deploy needed afterwards, as a phrase: "no fixes raised afterwards", "1 fix raised afterwards". */
export function fixesAfterwardsPhrase(fixCount: number): string {
	if (fixCount === 0) return 'no fixes raised afterwards';
	if (fixCount === oneFix) return '1 fix raised afterwards';
	return `${fixCount} fixes raised afterwards`;
}
