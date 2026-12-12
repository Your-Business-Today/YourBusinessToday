import type { CommitCheck } from './commitCheck';
import type { MergeDeploy } from './mergeDeploy';

const minutesForChecksToStart = 30;
const millisecondsPerMinute = 60_000;

/** How long after a merge GitHub has to start a check on its commit before the merge waits on nothing. */
export const checksStartWithinMilliseconds = minutesForChecksToStart * millisecondsPerMinute;

/**
 * The commits merged long enough ago that a check would have started on them, on which none has: the default branch
 * runs nothing on them, so their work went live as they merged. Each is given the moment its first merge was kept,
 * so every task one promotion carried shares one moment.
 */
export function unwatchedCommits(merges: MergeDeploy[], checks: CommitCheck[], now: Date): Map<string, string> {
	const watchedCommits = new Set(checks.map((check) => check.commitSha));
	const latestMergeMoment = now.getTime() - checksStartWithinMilliseconds;
	const unwatched = new Map<string, string>();
	for (const merge of merges) {
		const isWatched = watchedCommits.has(merge.commitSha);
		const isTooRecent = Date.parse(merge.mergedAt) > latestMergeMoment;
		if (isWatched || isTooRecent) continue;
		const earlierMoment = unwatched.get(merge.commitSha) ?? merge.mergedAt;
		unwatched.set(merge.commitSha, earlierOf(earlierMoment, merge.mergedAt));
	}
	return unwatched;
}

function earlierOf(first: string, second: string): string {
	return Date.parse(first) <= Date.parse(second) ? first : second;
}
