import { describe, expect, it } from 'vitest';
import { projectsDeployingOnMerge } from './deployOnMerge';
import { parseProjectRecord } from '$lib/server/projects/projectRecord';
import type { PullRequestEvent } from '$lib/server/deploys/readPullRequestEvent';

const repositoryUrl = 'https://github.com/example/harbour-lane';

function projectRow(id: string, fields: Record<string, unknown> = {}): Record<string, unknown> {
	return { id, owner_id: 'owner', name: id, status: 'building', repository_url: repositoryUrl, deploy_staging_at: '00:00:00', ...fields };
}

function mergeInto(baseBranch: string): PullRequestEvent {
	return { change: 'merged', branchName: 'feature/round-the-total', baseBranch, url: `${repositoryUrl}/pull/4`, repositoryUrl, mergeCommitSha: '' };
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
