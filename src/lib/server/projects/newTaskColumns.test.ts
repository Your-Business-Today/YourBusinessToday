import { describe, expect, it } from 'vitest';
import { designReviewLimits } from '$lib/data/designReview';
import { requestColumns } from './newTaskColumns';

const { longestText } = designReviewLimits;
const seed = {
	title: 'Add a gate',
	details: '',
	dueDate: null,
	parentTaskId: null,
	waitsForTaskId: null,
	goalId: null,
	kind: 'support'
} as const;

describe('the design change of a new task', () => {
	it('waits for approval when it fits the task', () => {
		const designChange = 'd'.repeat(longestText);
		expect(requestColumns({ ...seed, designChange })).toMatchObject({ design_review_state: 'awaiting', design_change: designChange });
	});

	it('is refused by name, never cut, when it is longer than a task holds', () => {
		const designChange = 'd'.repeat(longestText + 1);
		expect(() => requestColumns({ ...seed, designChange })).toThrow(`designChange is ${longestText + 1} characters; keep it to ${longestText}.`);
	});

	it('is left out of a task that changes no design', () => {
		expect(requestColumns(seed)).not.toHaveProperty('design_change');
	});
});
