import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mergeabilities } from '$lib/server/github/pullRequestMergeability';
import { deployWindowOutcomes, deployWindowStarts } from '$lib/data/deployWindow';
import { parseProjectRecord, type Project } from '$lib/server/projects/projectRecord';
import type { PullRequest } from '$lib/server/github/pullRequests';
import type { PullRequestEvent } from '$lib/server/deploys/readPullRequestEvent';
import type { SupabaseClient } from '@supabase/supabase-js';

const promotion = vi.hoisted((): PullRequest => ({ number: 31, nodeId: 'PR_31', url: 'https://github.com/example/harbour-lane/pull/31' }));
const fake = vi.hoisted(() => ({
	projectRows: [] as Record<string, unknown>[],
	leftOpen: null as PullRequest | null,
	isOpenedElsewhereFirst: false,
	opened: 0,
	recorded: [] as { projectId: string; startedBy: string; outcome: string }[]
}));

vi.mock('$lib/server/deploys/findProjectsByRepository', () => ({
	findProjectsByRepository: async () => fake.projectRows.map(parseProjectRecord)
}));
vi.mock('$lib/server/projects/getTasksForProject', () => ({ getTasksForProject: async () => [] }));
vi.mock('./raiseConflictTask', () => ({ raiseConflictTaskOnce: async () => null }));
vi.mock('./recordDeployWindow', () => ({
	recordMergeDeploy: async (_supabase: unknown, projectId: string, _date: string, run: { outcome: string }) =>
		void fake.recorded.push({ projectId, startedBy: 'merge', outcome: run.outcome })
}));
vi.mock('$lib/server/github/compareBranches', () => ({
	compareBranches: async () => ({ aheadBy: 2, commits: [], hasTheSameFiles: false })
}));
vi.mock('$lib/server/github/enableAutoMerge', () => ({ enableAutoMerge: async () => undefined }));
vi.mock('$lib/server/github/pullRequests', () => ({
	findOpenPullRequest: async () => fake.leftOpen,
	mergePullRequest: async () => undefined,
	rewritePullRequestBody: async () => undefined,
	openPullRequest: async () => {
		if (fake.isOpenedElsewhereFirst) {
			fake.isOpenedElsewhereFirst = false;
			fake.leftOpen = promotion;
			throw new Error('GitHub answered 422: Validation Failed; A pull request already exists for example:staging.');
		}
		fake.opened += 1;
		fake.leftOpen = promotion;
		return promotion;
	}
}));
vi.mock('$lib/server/github/pullRequestMergeability', async (importOriginal) => ({
	...(await importOriginal<object>()),
	settledMergeability: async () => mergeabilities.mergeable
}));

const { deployMergedStaging, projectsDeployingOnMerge } = await import('./deployOnMerge');

const repositoryUrl = 'https://github.com/example/harbour-lane';
const supabase = {} as SupabaseClient;

function projectRow(id: string, fields: Record<string, unknown> = {}): Record<string, unknown> {
	return { id, owner_id: 'owner', name: id, status: 'building', repository_url: repositoryUrl, deploy_staging_at: '00:00:00', ...fields };
}

function mergeInto(baseBranch: string, branchName = 'feature/round-the-total'): PullRequestEvent {
	const url = `${repositoryUrl}/pull/${branchName.length}`;
	return { change: 'merged', branchName, baseBranch, url, repositoryUrl, mergeCommitSha: 'a'.repeat(40) };
}

describe('which projects a merge into staging promotes', () => {
	const ticked = parseProjectRecord(projectRow('ticked', { deploys_on_merge: true }));

	it('is off for a project whose row says nothing of it, as every project is before its owner ticks it', () => {
		expect(parseProjectRecord(projectRow('untouched')).deploysOnMerge).toBe(false);
		expect(projectsDeployingOnMerge(mergeInto('staging'), [parseProjectRecord(projectRow('untouched'))])).toEqual([]);
	});

	it('promotes a ticked project only for a merge into its staging branch, and never a closed one', () => {
		expect(projectsDeployingOnMerge(mergeInto('staging'), [ticked])).toEqual([ticked]);
		expect(projectsDeployingOnMerge(mergeInto('main'), [ticked])).toEqual([]);
		const closed = parseProjectRecord(projectRow('closed', { deploys_on_merge: true, status: 'closed' }));
		expect(projectsDeployingOnMerge(mergeInto('staging'), [closed])).toEqual([]);
	});
});

describe('deploying on merge', () => {
	beforeEach(() => Object.assign(fake, { projectRows: [], leftOpen: null, isOpenedElsewhereFirst: false, opened: 0, recorded: [] }));

	it('does nothing on a project left unticked, so its window and Deploy now are all it has', async () => {
		fake.projectRows = [projectRow('untouched')];
		expect(await deployMergedStaging(supabase, mergeInto('staging'))).toEqual([]);
		expect(fake.opened).toBe(0);
		expect(fake.recorded).toEqual([]);
	});

	it('does nothing for a pull request that only opened', async () => {
		fake.projectRows = [projectRow('ticked', { deploys_on_merge: true })];
		expect(await deployMergedStaging(supabase, { ...mergeInto('staging'), change: 'opened' })).toEqual([]);
	});

	it('opens the promotion on the first merge and records it as started by a merge', async () => {
		fake.projectRows = [projectRow('ticked', { deploys_on_merge: true }), projectRow('untouched')];
		const runs = await deployMergedStaging(supabase, mergeInto('staging'));
		expect(runs).toMatchObject([{ projectId: 'ticked', outcome: deployWindowOutcomes.opened, pullRequestUrl: promotion.url }]);
		expect(fake.recorded).toEqual([{ projectId: 'ticked', startedBy: deployWindowStarts.merge, outcome: deployWindowOutcomes.opened }]);
	});

	it('carries merges that land while the promotion is open in that one promotion', async () => {
		fake.projectRows = [projectRow('ticked', { deploys_on_merge: true })];
		await deployMergedStaging(supabase, mergeInto('staging', 'feature/round-the-total'));
		await deployMergedStaging(supabase, mergeInto('staging', 'feature/print-the-quote'));
		const third = await deployMergedStaging(supabase, mergeInto('staging', 'fix/late-invoice'));
		expect(fake.opened).toBe(1);
		expect(third).toMatchObject([{ outcome: deployWindowOutcomes.reused, pullRequestUrl: promotion.url }]);
	});

	it('reuses the promotion another merge opened a moment before, rather than failing', async () => {
		fake.projectRows = [projectRow('ticked', { deploys_on_merge: true })];
		fake.isOpenedElsewhereFirst = true;
		const runs = await deployMergedStaging(supabase, mergeInto('staging'));
		expect(runs).toMatchObject([{ outcome: deployWindowOutcomes.reused, pullRequestUrl: promotion.url }]);
		expect(fake.recorded).toEqual([{ projectId: 'ticked', startedBy: deployWindowStarts.merge, outcome: deployWindowOutcomes.reused }]);
	});
});
