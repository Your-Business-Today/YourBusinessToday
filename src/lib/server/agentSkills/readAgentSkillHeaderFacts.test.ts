import { beforeEach, describe, expect, it, vi } from 'vitest';
import { readAgentSkillHeaderFacts } from './readAgentSkillHeaderFacts';
import { aLiveProject, aRun, harbourId } from './testing/agentSkillFixtures';

const world = { isStaff: true, runs: [] as unknown[], failure: null as unknown };

vi.mock('$lib/server/auth/getProfileFlags', () => ({ getProfileFlags: async () => ({ isStaff: world.isStaff, isAdmin: false, isRestricted: false }) }));
vi.mock('./readAgentSkillCadences', () => ({ readAgentSkillCadences: async () => [] }));
vi.mock('./readAgentSkillRuns', () => ({
	readRunsOfProjects: async () => {
		if (world.failure !== null) throw world.failure;
		return world.runs;
	}
}));

const locals = { supabase: {} } as unknown as App.Locals;

describe('the agent skill facts on a project’s header', () => {
	beforeEach(() => Object.assign(world, { isStaff: true, runs: [], failure: null }));

	it('shows the team one fact for a skill never run, linking to the tab', async () => {
		expect(await readAgentSkillHeaderFacts(locals, aLiveProject())).toEqual([{ label: 'Project review never run', href: `/projects/${harbourId}/agent-skills` }]);
	});

	it('shows nothing for a skill run within its cadence', async () => {
		world.runs = [aRun({ runAt: new Date().toISOString() })];
		expect(await readAgentSkillHeaderFacts(locals, aLiveProject())).toEqual([]);
	});

	it('shows nothing to someone who is not on the team', async () => {
		world.isStaff = false;
		expect(await readAgentSkillHeaderFacts(locals, aLiveProject())).toEqual([]);
	});

	it('shows nothing before 0336 has run', async () => {
		world.failure = { code: '42P01' };
		expect(await readAgentSkillHeaderFacts(locals, aLiveProject())).toEqual([]);
	});
});
