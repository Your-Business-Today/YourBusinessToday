import { describe, expect, it } from 'vitest';
import { agentSkillsOnProject, type AgentSkillHistory } from './agentSkillsOnProject';
import { aCadenceChange, aLiveProject, aRun } from './testing/agentSkillFixtures';

const now = new Date('2026-12-03T09:00:00Z');
const noHistory: AgentSkillHistory = { cadenceChanges: [], runs: [] };

function projectReviewOn(project = aLiveProject(), history: AgentSkillHistory = noHistory) {
	return agentSkillsOnProject(project, history, now).find((skill) => skill.key === 'project_review')!;
}

describe('a project’s agent skills', () => {
	it('expects the Project review weekly on a live site, and nowhere else until someone sets it', () => {
		expect(projectReviewOn().cadence).toBe('weekly');
		expect(projectReviewOn(aLiveProject({ status: 'scoping' })).cadence).toBe('off');
		expect(projectReviewOn(aLiveProject({ environment_url: '' })).cadence).toBe('off');
	});

	it('takes the latest cadence set over the starting one', () => {
		const history = { cadenceChanges: [aCadenceChange({ cadence: 'quarterly', setByName: 'Jane Doe' }), aCadenceChange()], runs: [] };
		const skill = projectReviewOn(aLiveProject({ status: 'scoping' }), history);
		expect(skill.cadence).toBe('quarterly');
		expect(skill.cadenceSetBy).toBe('Jane Doe');
	});

	it('takes the latest run as the last run', () => {
		const history = { cadenceChanges: [], runs: [aRun({ id: 'latest' }), aRun({ id: 'older', runAt: '2026-11-01T09:00:00Z' })] };
		const skill = projectReviewOn(aLiveProject(), history);
		expect(skill.lastRun).toMatchObject({ id: 'latest' });
		expect(skill.standing).toMatchObject({ kind: 'up_to_date' });
	});

	it('ignores runs of another project and of a key no longer served', () => {
		const history = { cadenceChanges: [], runs: [aRun({ projectId: 'elsewhere' }), aRun({ skillKey: 'retired_skill' })] };
		const skill = projectReviewOn(aLiveProject(), history);
		expect(skill.lastRun).toBeNull();
		expect(skill.standing).toEqual({ kind: 'never_run' });
		expect(agentSkillsOnProject(aLiveProject(), history, now).map((each) => each.key)).not.toContain('retired_skill');
	});

	it('gives a prompt that names the project and the skill', () => {
		const prompt = projectReviewOn().runPrompt;
		expect(prompt).toContain('Harbour');
		expect(prompt).toContain('project_review');
	});
});
