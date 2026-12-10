import { parseProjectRecord, type Project } from '$lib/server/projects/projectRecord';
import type { AgentSkillCadenceChange, AgentSkillRun } from '$lib/data/agentSkills/agentSkillOnProject';

export const harbourId = '11111111-1111-4111-8111-111111111111';

/** A client's portal in service, unless the overrides say otherwise. */
export function aLiveProject(overrides: Record<string, unknown> = {}): Project {
	const row = { id: harbourId, owner_id: 'owner', name: 'Harbour', description: '', status: 'maintenance', priority: 1, environment_url: 'https://harbour.example', created_at: '2026-01-01T00:00:00Z' };
	return parseProjectRecord({ ...row, ...overrides });
}

export function aRun(overrides: Partial<AgentSkillRun> = {}): AgentSkillRun {
	const run = { id: 'run', projectId: harbourId, skillKey: 'project_review', outcome: 'Steady.', reportUrl: 'https://report.example', needsAttention: false, runByName: 'Joe Bloggs', runAt: '2026-12-01T09:00:00Z' };
	return { ...run, ...overrides };
}

export function aCadenceChange(overrides: Partial<AgentSkillCadenceChange> = {}): AgentSkillCadenceChange {
	const change = { projectId: harbourId, skillKey: 'project_review', cadence: 'monthly' as const, setByName: 'Jane Doe', setAt: '2026-11-01T09:00:00Z' };
	return { ...change, ...overrides };
}
