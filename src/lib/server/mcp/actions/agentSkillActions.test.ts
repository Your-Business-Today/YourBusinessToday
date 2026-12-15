import { beforeEach, describe, expect, it, vi } from 'vitest';
import { agentSkillActions } from './agentSkillActions';
import { reportLinkRefusal, findAgentSkill } from '$lib/server/agentSkills/agentSkills';
import { agentSkillRefusals } from '$lib/data/agentSkills/agentSkillRules';
import { harbourId } from '$lib/server/agentSkills/testing/agentSkillFixtures';
import type { McpCaller } from '../resolveMcpCaller';

const world = { inserted: [] as { table: string; row: Record<string, unknown> }[] };

vi.mock('../projectAccess', async () => {
	const { aLiveProject: liveProject, harbourId: id } = await import('$lib/server/agentSkills/testing/agentSkillFixtures');
	return { noReachableProject: 'No project you are on has that id.', reachableProject: async (_caller: unknown, given: string) => (given === id ? liveProject() : null) };
});
vi.mock('$lib/server/auth/getDisplayNameOf', () => ({ getDisplayNameOf: async () => 'Joe Bloggs' }));
vi.mock('$lib/server/agentSkills/readCadencesOfProjects', () => ({ readCadencesOfProjects: async () => [] }));
vi.mock('$lib/server/agentSkills/readAgentSkillRuns', () => ({ readRunsOfProjects: async () => [], readRunsOnProject: async () => [] }));

function insertingSupabase() {
	return {
		from: (table: string) => ({
			insert: (row: Record<string, unknown>) => {
				world.inserted.push({ table, row });
				const kept = { data: { id: 'run', ...row, run_at: '2026-12-10T09:00:00Z' }, error: null };
				return Object.assign(Promise.resolve({ error: null }), { select: () => ({ single: async () => kept }) });
			}
		})
	};
}

const joe = { accountId: 'joe', supabase: insertingSupabase() } as unknown as McpCaller;
const goodRun = { projectId: harbourId, key: 'project_review', outcome: 'Steady.', reportUrl: 'https://report.example/harbour' };

function run(name: string, input: Record<string, unknown>): Promise<string> {
	return agentSkillActions.find((action) => action.name === name)!.run(joe, input).then(String);
}

describe('agent skills over the connector', () => {
	beforeEach(() => (world.inserted = []));

	it('offers every action to staff alone', () => {
		agentSkillActions.forEach((action) => expect(action.audience).toBe('staff'));
	});

	it('answers a project the caller cannot reach as not found', async () => {
		expect(await run('record_agent_skill_run', { ...goodRun, projectId: '99999999-9999-4999-8999-999999999999' })).toBe('No project you are on has that id.');
	});

	it('refuses a Project review run with no report link, recording nothing', async () => {
		const answer = await run('record_agent_skill_run', { ...goodRun, reportUrl: '' });
		expect(answer).toContain(reportLinkRefusal(findAgentSkill('project_review')!));
		expect(world.inserted).toEqual([]);
	});

	it('records a good run once, under the caller', async () => {
		const answer = await run('record_agent_skill_run', goodRun);
		expect(answer).toContain('Recorded: Project review run on Harbour');
		expect(world.inserted).toHaveLength(1);
		expect(world.inserted[0].row).toMatchObject({ project_id: harbourId, skill_key: 'project_review', run_by: 'joe', run_by_name: 'Joe Bloggs', needs_attention: false });
	});

	it('refuses a cadence already in force and keeps a new one', async () => {
		expect(await run('set_agent_skill_cadence', { projectId: harbourId, key: 'project_review', cadence: 'weekly' })).toBe(agentSkillRefusals.cadenceUnchanged);
		expect(await run('set_agent_skill_cadence', { projectId: harbourId, key: 'project_review', cadence: 'monthly' })).toBe('Harbour now expects the Project review monthly.');
		expect(world.inserted.map(({ table }) => table)).toEqual(['agent_skill_cadences']);
	});

	it('names an unknown skill rather than guessing', async () => {
		expect(await run('read_agent_skill', { key: 'forensics' })).toContain('The skill must be one of: project_review, create_customer_portal, portal_drift_check, service_costs_from_bills.');
	});
});
