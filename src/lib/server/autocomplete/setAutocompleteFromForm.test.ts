import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setGoalAutocompleteFromForm, setTaskAutocompleteFromForm } from './setAutocompleteFromForm';
import { setGoalAutocomplete } from '$lib/server/goals/setGoalAutocomplete';
import { setTaskAutocomplete } from '$lib/server/projects/setTaskAutocomplete';
import type { SupabaseClient } from '@supabase/supabase-js';

vi.mock('$lib/server/projects/getTask', () => ({
	getTask: async (_supabase: unknown, taskId: string) => ({ id: taskId, projectId: 'project-1' })
}));
vi.mock('$lib/server/goals/getGoal', () => ({
	getGoal: async (_supabase: unknown, goalId: string) => ({ id: goalId, projectId: 'project-1' })
}));
vi.mock('$lib/server/goals/setGoalAutocomplete', () => ({ setGoalAutocomplete: vi.fn() }));
vi.mock('$lib/server/projects/setTaskAutocomplete', () => ({ setTaskAutocomplete: vi.fn() }));

const supabase = {} as SupabaseClient;
const forbidden = 403;
const isStaff = true;
const isNotStaff = false;
const refused = { saveCount: 0, status: forbidden };
const saved = { saveCount: 1, status: undefined };

function taskForm(choice: string): FormData {
	const formData = new FormData();
	formData.set('taskId', 'task-1');
	formData.set('autocomplete', choice);
	return formData;
}

function goalForm(isAutocomplete: boolean): FormData {
	const formData = new FormData();
	formData.set('isAutocomplete', String(isAutocomplete));
	return formData;
}

const taskCases = [
	{ choice: 'on', isStaff: isNotStaff, ...refused },
	{ choice: 'off', isStaff: isNotStaff, ...refused },
	{ choice: 'follow_goal', isStaff: isNotStaff, ...refused },
	{ choice: 'on', isStaff, ...saved },
	{ choice: 'off', isStaff, ...saved },
	{ choice: 'follow_goal', isStaff, ...saved }
];

const goalCases = [
	{ isAutocomplete: true, isStaff: isNotStaff, ...refused },
	{ isAutocomplete: false, isStaff: isNotStaff, ...refused },
	{ isAutocomplete: true, isStaff, ...saved },
	{ isAutocomplete: false, isStaff, ...saved }
];

beforeEach(() => vi.clearAllMocks());

function statusOf(answer: object): number | undefined {
	return 'status' in answer ? Number(answer.status) : undefined;
}

describe('autocomplete is how staff schedule builds, so only staff change it on the site', () => {
	it.each(taskCases)('a task set $choice by staff ($isStaff) is saved $saveCount times', async (taskCase) => {
		const form = taskForm(taskCase.choice);
		const answer = await setTaskAutocompleteFromForm(supabase, 'project-1', form, taskCase.isStaff);
		expect(setTaskAutocomplete).toHaveBeenCalledTimes(taskCase.saveCount);
		expect(statusOf(answer)).toBe(taskCase.status);
	});

	it.each(goalCases)('a goal switched to $isAutocomplete by staff ($isStaff) is saved $saveCount times', async (goalCase) => {
		const form = goalForm(goalCase.isAutocomplete);
		const answer = await setGoalAutocompleteFromForm(supabase, 'project-1', 'goal-1', form, goalCase.isStaff);
		expect(setGoalAutocomplete).toHaveBeenCalledTimes(goalCase.saveCount);
		expect(statusOf(answer)).toBe(goalCase.status);
	});
});
