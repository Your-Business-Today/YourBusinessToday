import { checkStates, type CommitCheck } from './commitCheck';
import type { MergeDeploy } from './mergeDeploy';
import { unwatchedCommits } from './unwatchedCommits';

/** A merge that has gone live, when it did, and whether that was because nothing ran on its commit. */
export type LiveMerge = MergeDeploy & { liveAt: string; isUnwatched: boolean };

/**
 * The merges, of those not yet live, whose work is now live, each with the moment it went live. A merge is live when
 * every check on its commit has passed there or on a later merge, which deployed it too. A merge that started no
 * checks of its own is live once a later merge is, and, once no check has started on it in the time one would, as of
 * its merge: its default branch runs nothing on it.
 */
export function liveMerges(merges: MergeDeploy[], checks: CommitCheck[], now: Date = new Date()): LiveMerge[] {
	const latestFirst = [...merges].sort((first, second) => second.mergedAt.localeCompare(first.mergedAt));
	const unwatched = unwatchedCommits(merges, checks, now);
	const passedLater = new Set<string>();
	const nowLive: LiveMerge[] = [];
	let isLaterMergeLive = false;
	for (const merge of latestFirst) {
		const ownChecks = checks.filter((check) => check.commitSha === merge.commitSha);
		const isUnwatched = unwatched.has(merge.commitSha);
		const isLive: boolean = merge.liveAt !== null || isUnwatched || isNowLive(ownChecks, passedLater, isLaterMergeLive);
		const liveAt = unwatched.get(merge.commitSha) ?? now.toISOString();
		if (isLive && merge.liveAt === null) nowLive.push({ ...merge, liveAt, isUnwatched });
		for (const check of ownChecks) if (check.state === checkStates.passed) passedLater.add(check.checkName);
		isLaterMergeLive = isLaterMergeLive || isLive;
	}
	return nowLive;
}

function isNowLive(ownChecks: CommitCheck[], passedLater: Set<string>, isLaterMergeLive: boolean): boolean {
	if (ownChecks.length === 0) return isLaterMergeLive;
	return ownChecks.every((check) => check.state === checkStates.passed || passedLater.has(check.checkName));
}
