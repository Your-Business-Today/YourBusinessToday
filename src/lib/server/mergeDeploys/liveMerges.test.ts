import { describe, expect, it } from 'vitest';
import { liveMerges, type LiveMerge } from './liveMerges';
import type { CheckState, CommitCheck } from './commitCheck';
import type { MergeDeploy } from './mergeDeploy';

const firstCommit = 'a'.repeat(40);
const secondCommit = 'b'.repeat(40);
const soonAfter = new Date('2026-10-20T11:05:00Z');
const longAfter = new Date('2026-10-21T09:00:00Z');

function merge(commitSha: string, mergedAt: string, liveAt: string | null = null, taskId = `task-${commitSha}`): MergeDeploy {
	return { id: `${taskId}-${commitSha}`, taskId, projectId: 'project', commitSha, pullRequestUrl: '', mergedAt, liveAt };
}

function check(commitSha: string, checkName: string, state: CheckState): CommitCheck {
	return { commitSha, checkName, state, runUrl: '' };
}

function idsOf(merges: LiveMerge[]): string[] {
	return merges.map((live) => live.id);
}

const first = merge(firstCommit, '2026-10-20T10:50:00Z');
const second = merge(secondCommit, '2026-10-20T11:00:00Z');

describe('which merges are live', () => {
	it('is a merge whose every check on its commit has passed', () => {
		const checks = [check(firstCommit, 'ci', 'passed'), check(firstCommit, 'Production deploy', 'passed')];
		expect(idsOf(liveMerges([first], checks, soonAfter))).toEqual([first.id]);
	});

	it('is not a merge with a check still running or failed', () => {
		const running = [check(firstCommit, 'ci', 'passed'), check(firstCommit, 'Production deploy', 'running')];
		const failed = [check(firstCommit, 'ci', 'failed')];
		expect(liveMerges([first], running, longAfter)).toEqual([]);
		expect(liveMerges([first], failed, longAfter)).toEqual([]);
	});

	it('is a merge whose failed check passed on a later merge, which deployed it too', () => {
		const checks = [check(firstCommit, 'ci', 'failed'), check(secondCommit, 'ci', 'passed')];
		expect(idsOf(liveMerges([first, second], checks, soonAfter))).toEqual([second.id, first.id]);
	});

	it('is not a later merge because an earlier one passed', () => {
		const checks = [check(firstCommit, 'ci', 'passed'), check(secondCommit, 'ci', 'failed')];
		expect(idsOf(liveMerges([first, second], checks, soonAfter))).toEqual([first.id]);
	});

	it('is a merge that started no checks once a later merge is live, and not before while checks may still start', () => {
		expect(idsOf(liveMerges([first, second], [check(secondCommit, 'ci', 'passed')], soonAfter))).toEqual([second.id, first.id]);
		expect(liveMerges([first], [], soonAfter)).toEqual([]);
	});

	it('leaves out a merge already live', () => {
		const alreadyLive = merge(firstCommit, '2026-10-20T10:50:00Z', '2026-10-20T10:55:00Z');
		expect(liveMerges([alreadyLive], [check(firstCommit, 'ci', 'passed')], soonAfter)).toEqual([]);
	});

	it('is live as of the moment it passed when its checks passed', () => {
		const [live] = liveMerges([first], [check(firstCommit, 'ci', 'passed')], soonAfter);
		expect(live.liveAt).toBe(soonAfter.toISOString());
		expect(live.isUnwatched).toBe(false);
	});
});

describe('a merge on whose commit no check ever started', () => {
	const promotedFirst = merge(firstCommit, '2026-11-23T00:04:14.100Z', null, 'tutorials');
	const promotedSecond = merge(firstCommit, '2026-11-23T00:04:14.400Z', null, 'setup');
	const dayAfter = new Date('2026-11-24T00:00:00Z');

	it('is live once a check would have started, as of its first merge, every task of the promotion at one moment', () => {
		const live = liveMerges([promotedFirst, promotedSecond], [], dayAfter);
		expect(live.map((merge) => merge.liveAt)).toEqual([promotedFirst.mergedAt, promotedFirst.mergedAt]);
		expect(live.every((merge) => merge.isUnwatched)).toBe(true);
	});

	it('waits half an hour for a check to start', () => {
		expect(liveMerges([promotedFirst], [], new Date('2026-11-23T00:20:00Z'))).toEqual([]);
		expect(liveMerges([promotedFirst], [], new Date('2026-11-23T00:40:00Z'))).toHaveLength(1);
	});

	it('keeps waiting where a check started and has not finished', () => {
		expect(liveMerges([promotedFirst], [check(firstCommit, 'Production deploy', 'running')], dayAfter)).toEqual([]);
	});
});
