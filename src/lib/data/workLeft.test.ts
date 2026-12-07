import { describe, expect, it } from 'vitest';
import { githubAgent, lifecycleSteps, type LifecycleStepName } from './lifecycleStep';
import { partsLeftAfterMerge, workLeftOn, workLeftSentence, type RecordedStep } from './workLeft';

const session = 'Claude cloud session';

function step(name: LifecycleStepName, agent: string, note = ''): RecordedStep {
	return { step: name, agent, note };
}

describe('reading what is still left on a task', () => {
	it('finds nothing left on work built and merged', () => {
		const steps = [
			step(lifecycleSteps.building, session),
			step(lifecycleSteps.pullRequestOpen, githubAgent),
			step(lifecycleSteps.merged, githubAgent)
		];
		expect(workLeftOn(steps)).toBeNull();
	});

	it('keeps a release recorded before the merge, since GitHub says nothing about what is left', () => {
		const release = step(lifecycleSteps.released, session, 'points 4 and 5');
		const steps = [step(lifecycleSteps.building, session), release, step(lifecycleSteps.merged, githubAgent)];
		expect(workLeftOn(steps)).toEqual({ note: 'points 4 and 5' });
	});

	it('takes a release recorded after the merge', () => {
		const steps = [step(lifecycleSteps.merged, githubAgent), step(lifecycleSteps.released, session, 'point 5')];
		expect(workLeftOn(steps)).toEqual({ note: 'point 5' });
	});

	it('lets a later session that takes the work up again clear the release', () => {
		const steps = [step(lifecycleSteps.released, session, 'point 5'), step(lifecycleSteps.building, 'Mac mini')];
		expect(workLeftOn(steps)).toBeNull();
	});

	it('says to read the last message when the release named nothing', () => {
		expect(workLeftSentence({ note: '' })).toContain('read the last message');
		expect(workLeftSentence({ note: 'point 5' })).toBe('Still left: point 5');
	});
});

describe('showing the parts left at the top of a task', () => {
	it('shows nothing for a task released before any of its work merged', () => {
		expect(partsLeftAfterMerge([step(lifecycleSteps.released, session, 'waiting on Frank')])).toBeNull();
	});

	it('shows what is left once part of the work has merged', () => {
		const steps = [step(lifecycleSteps.merged, githubAgent), step(lifecycleSteps.released, session, 'point 5')];
		expect(partsLeftAfterMerge(steps)).toEqual({ note: 'point 5' });
	});
});
