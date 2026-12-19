import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildSeenLimits } from '$lib/data/liveBuildChecks/buildSeenRules';
import { makeProjectErrorKey, projectKeyRefusal } from '$lib/server/projectErrors/projectErrorKeys';
import { ErrorLogStandIn } from '$lib/server/projectErrors/testing/errorLogStandIn.fixture';
import { buildsStillToSee, liveBuildChecksTable, type BuildToSee } from './buildsToSee';
import { answerBuildSeen, answerBuildsToSee, LiveBuildStatus } from './liveBuildDoor';

const projectId = '77777777-7777-4777-8777-777777777777';
const otherProjectId = '77777777-7777-4777-8777-000000000009';
const taskId = '88888888-8888-4888-8888-888888888888';
const now = new Date('2026-12-19T09:00:00Z');
const migration = readFileSync('migrations/0507_live_build_checks.sql', 'utf8');

function build(id: string, wentLiveAt: string): BuildToSee {
	return { taskId: id, goalId: null, title: `Build ${id}`, story: '', details: '', wentLiveAt };
}

describe('the builds still to be seen working', () => {
	it('leaves out a build seen since it went live, and brings it back when it goes live again', () => {
		const first = build('a', '2026-12-18T00:04:00+00:00');
		const second = build('b', '2026-12-18T00:04:00+00:00');
		const seen = [{ taskId: 'a', wentLiveAt: '2026-12-18T00:04:00.000Z' }];
		expect(buildsStillToSee([first, second], seen)).toEqual([second]);
		const liveAgain = build('a', '2026-12-19T00:03:00+00:00');
		expect(buildsStillToSee([liveAgain], seen)).toEqual([liveAgain]);
	});
});

describe('the doors a project reads and answers its live builds through', () => {
	it('refuse a call with no key, a wrong key or another project’s key', async () => {
		const database = new ErrorLogStandIn();
		const key = await makeProjectErrorKey(database.client, projectId, 'owner');
		const refusal = { status: LiveBuildStatus.wrongKey, body: { refusal: projectKeyRefusal } };
		expect(await answerBuildsToSee(database.client, projectId, null, now)).toEqual(refusal);
		expect(await answerBuildsToSee(database.client, otherProjectId, `Bearer ${key}`, now)).toEqual(refusal);
		const call = { projectId, taskId, authorisation: 'Bearer not-the-key', text: '{}' };
		expect(await answerBuildSeen(database.client, call, now)).toEqual(refusal);
	});

	it('refuse what is not a check before reading anything', async () => {
		const database = new ErrorLogStandIn();
		const key = await makeProjectErrorKey(database.client, projectId, 'owner');
		const call = { projectId, taskId, authorisation: `Bearer ${key}`, text: '["not", "a", "check"]' };
		expect(await answerBuildSeen(database.client, call, now)).toMatchObject({ status: LiveBuildStatus.refused });
		expect(await answerBuildSeen(database.client, { ...call, text: '{"lines": []}' }, now)).toMatchObject({ status: LiveBuildStatus.refused });
	});
});

describe('migration 0507, live build checks', () => {
	it('keeps one check for each going live of a task, with as many lines as the rules allow', () => {
		expect(migration).toContain(`create table if not exists public.${liveBuildChecksTable}`);
		expect(migration).toContain('unique (task_id, live_at)');
		expect(migration).toContain(`jsonb_array_length(lines) between 1 and ${buildSeenLimits.mostLines}`);
		expect(migration).toContain(`alter table public.${liveBuildChecksTable} enable row level security`);
	});
});
