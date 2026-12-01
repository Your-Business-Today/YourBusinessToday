import { describe, expect, it } from 'vitest';
import { raiseToTodo, storyRaiseLimits, storyRaiseRefusals, validateStoryRaise } from './storyRaiseRules';

const storyId = '11111111-1111-4111-8111-111111111111';
const projectId = '22222222-2222-4222-8222-222222222222';
const otherProjectId = '33333333-3333-4333-8333-333333333333';
const projects = [{ id: projectId, name: 'Portal' }];

function reading(values: Record<string, string>) {
	return (field: string) => values[field] ?? '';
}

describe('validateStoryRaise', () => {
	it('takes a to-do and a task on a listed project', () => {
		const asTodo = reading({ storyId, title: 'Read the new fire door guidance', raiseTo: raiseToTodo });
		const asTask = reading({ storyId, title: 'Bid for the tender', raiseTo: projectId });
		expect(validateStoryRaise(asTodo, projects)).toEqual({ storyId, title: 'Read the new fire door guidance', projectId: null });
		expect(validateStoryRaise(asTask, projects)).toEqual({ storyId, title: 'Bid for the tender', projectId });
	});

	it('refuses a project the person may not raise on', () => {
		const elsewhere = reading({ storyId, title: 'Bid', raiseTo: otherProjectId });
		expect(validateStoryRaise(elsewhere, projects)).toBe(storyRaiseRefusals.destination);
	});

	it('refuses a missing story, and a title that is empty or longer than its column, rather than cutting it', () => {
		const tooLongTitle = 'x'.repeat(storyRaiseLimits.longestTitle + 1);
		expect(validateStoryRaise(reading({ storyId: 'story', title: 'Bid', raiseTo: raiseToTodo }), projects)).toBe(storyRaiseRefusals.story);
		expect(validateStoryRaise(reading({ storyId, title: '', raiseTo: raiseToTodo }), projects)).toBe(storyRaiseRefusals.title);
		expect(validateStoryRaise(reading({ storyId, title: tooLongTitle, raiseTo: raiseToTodo }), projects)).toBe(storyRaiseRefusals.title);
	});
});
