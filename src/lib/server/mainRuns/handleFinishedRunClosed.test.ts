import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mainRunOutcomes, type FinishedRun } from '$lib/data/mainRun';
import { parseProjectRecord } from '$lib/server/projects/projectRecord';
import type { ProjectStatus } from '$lib/data/projectStatus';
import type { SupabaseClient } from '@supabase/supabase-js';

const fake = vi.hoisted(() => ({ projects: [] as unknown[], raised: [] as string[] }));

vi.mock('$lib/server/deploys/findProjectsByRepository', () => ({ findProjectsByRepository: async () => fake.projects }));
vi.mock('./recordMainRun', () => ({ recordMainRun: async () => true }));
vi.mock('$lib/server/mergeDeploys/handleCommitCheck', () => ({ handleCommitCheck: async () => false }));
vi.mock('./raiseFailedRunTask', () => ({
	raiseFailedRunTask: async (_supabase: unknown, project: { id: string }) => {
		fake.raised.push(project.id);
		return `fix-on-${project.id}`;
	}
}));

const { handleFinishedRun } = await import('./handleFinishedRun');

const repositoryUrl = 'https://github.com/Your-Business-Today/jewel-bespoke-build';

const failedMigrationRun: FinishedRun = {
	checkName: 'run migrations',
	outcome: mainRunOutcomes.failed,
	runUrl: `${repositoryUrl}/actions/runs/1`,
	finishedAt: '2026-12-03T10:00:00Z',
	repositoryUrl,
	branch: 'main',
	isProductionDeploy: false,
	runId: '1',
	commitSha: 'abc123'
};

function projectWithStatus(id: string, status: ProjectStatus) {
	return parseProjectRecord({ id, owner_id: 'owner', name: id, status, repository_url: repositoryUrl, default_branch: 'main' });
}

describe('a failed run on a closed project', () => {
	beforeEach(() => {
		fake.raised = [];
	});

	it('raises no FIX, while the same failure on a live project does', async () => {
		fake.projects = [projectWithStatus('closed-portal', 'closed'), projectWithStatus('live-portal', 'maintenance')];
		const outcome = await handleFinishedRun({} as SupabaseClient, failedMigrationRun);
		expect(fake.raised).toEqual(['live-portal']);
		expect(outcome).toEqual({
			kind: 'recorded',
			projects: [
				{ projectId: 'closed-portal', isNew: true, fixTaskId: null },
				{ projectId: 'live-portal', isNew: true, fixTaskId: 'fix-on-live-portal' }
			]
		});
	});
});
