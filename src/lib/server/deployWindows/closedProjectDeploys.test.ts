import { describe, expect, it, vi } from 'vitest';
import { parseProjectRecord } from '$lib/server/projects/projectRecord';
import { closedProjectNotDeployed, deployRefusalFor, noRepositoryToDeploy } from './promotionSentence';
import type { SupabaseClient } from '@supabase/supabase-js';

const fake = vi.hoisted(() => ({ promotedProjectIds: [] as string[] }));

vi.mock('./readLatestDeployWindow', () => ({ readLatestTimedWindow: async () => null }));
vi.mock('./recordDeployWindow', () => ({ recordTimedWindow: async () => undefined }));
vi.mock('./raiseConflictTask', () => ({ raiseConflictTaskOnce: async () => null }));
vi.mock('$lib/server/projects/getTasksForProject', () => ({ getTasksForProject: async () => [] }));
vi.mock('./promoteStaging', () => ({
	promoteStaging: async (project: { id: string }) => {
		fake.promotedProjectIds.push(project.id);
		return { outcome: 'nothing_to_promote', pullRequestUrl: '', note: '', summary: '', hasConflict: false };
	}
}));

const { runDeployWindows } = await import('./runDeployWindows');

const repositoryUrl = 'https://github.com/Your-Business-Today/jewel-bespoke-build';

function projectRow(id: string, status: string): Record<string, unknown> {
	return { id, owner_id: 'owner', name: id, status, repository_url: repositoryUrl, deploy_staging_at: '00:00:00' };
}

function databaseHolding(rows: Record<string, unknown>[]): SupabaseClient {
	const query: Record<string, unknown> = { then: (resolve: (value: unknown) => void) => resolve({ data: rows, error: null }) };
	for (const step of ['select', 'neq', 'not']) query[step] = () => query;
	return { from: () => query } as unknown as SupabaseClient;
}

describe('a closed project and its deploys', () => {
	it('is skipped by the deploy windows run, while a project on hold keeps its window', async () => {
		const rows = [projectRow('closed-portal', 'closed'), projectRow('held-portal', 'on_hold')];
		const runs = await runDeployWindows(databaseHolding(rows), new Date('2026-12-03T12:00:00Z'));
		expect(fake.promotedProjectIds).toEqual(['held-portal']);
		expect(runs.map((run) => run.projectId)).toEqual(['held-portal']);
	});

	it('refuses Deploy now with the reason', () => {
		const closed = parseProjectRecord(projectRow('closed-portal', 'closed'));
		expect(deployRefusalFor(closed)).toBe(closedProjectNotDeployed);
	});

	it('still refuses a project with no repository, and lets a live one deploy', () => {
		const live = parseProjectRecord(projectRow('live-portal', 'maintenance'));
		expect(deployRefusalFor({ ...live, repositoryUrl: '' })).toBe(noRepositoryToDeploy);
		expect(deployRefusalFor(live)).toBeNull();
	});
});
