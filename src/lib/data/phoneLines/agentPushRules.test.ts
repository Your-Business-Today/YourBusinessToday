import { describe, expect, it } from 'vitest';
import { agentPushStep, AgentPushSteps, hasGreetingToPush } from './agentPushRules';

const known = 'Hello, Ellie speaking.';
const wanted = 'Hello, you are through to Harbour Lane, Ellie speaking.';
const editedInTheDashboard = 'Hi, Ellie here.';

describe('the step approving a push takes against the live agent', () => {
	const cases = [
		{ name: 'the agent holds what YBT knew', knownValue: known, live: known, step: AgentPushSteps.send },
		{ name: 'the agent already holds the new value', knownValue: known, live: wanted, step: AgentPushSteps.alreadyLive },
		{ name: 'the agent was edited in the dashboard meanwhile', knownValue: known, live: editedInTheDashboard, step: AgentPushSteps.refusedDrift },
		{ name: 'YBT never knew what the agent held', knownValue: null, live: known, step: AgentPushSteps.refusedDrift },
		{ name: 'the agent holds no greeting at all', knownValue: known, live: null, step: AgentPushSteps.refusedDrift },
		{ name: 'nothing known and already live', knownValue: null, live: wanted, step: AgentPushSteps.alreadyLive }
	];
	for (const pushCase of cases) {
		it(pushCase.name, () => {
			const push = { knownValue: pushCase.knownValue, newValue: wanted };
			expect(agentPushStep(push, pushCase.live)).toBe(pushCase.step);
		});
	}
});

describe('whether a line has a greeting to push', () => {
	it('has one when the greeting differs from what the agent was known to hold', () => {
		expect(hasGreetingToPush({ greeting: wanted, greetingKnownOnAgent: known })).toBe(true);
	});

	it('has none when they are the same', () => {
		expect(hasGreetingToPush({ greeting: known, greetingKnownOnAgent: known })).toBe(false);
	});

	it('has one when nothing is known yet', () => {
		expect(hasGreetingToPush({ greeting: known, greetingKnownOnAgent: null })).toBe(true);
	});
});
