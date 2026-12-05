import { describe, expect, it } from 'vitest';
import { FormTracker } from './formTracker.svelte';
import { actionResultTypes } from './actionResultTypes';
import type { ActionResult } from '@sveltejs/kit';

type Submitted = (input: { update: () => Promise<void>; result: ActionResult }) => Promise<void>;

const saved: ActionResult = { type: actionResultTypes.success, status: 200 };

function submitWith(tracker: FormTracker, onSuccess: () => unknown): Submitted {
	const submit = tracker.submit(onSuccess) as unknown as (input: { cancel: () => void }) => Submitted;
	return submit({ cancel: () => {} });
}

describe('a form whose success step navigates', () => {
	it('refreshes only once the navigation has finished, so the two never race', async () => {
		const steps: string[] = [];
		const navigate = async () => {
			await Promise.resolve();
			steps.push('navigated');
		};
		const refresh = async () => {
			steps.push('refreshed');
		};
		await submitWith(new FormTracker(), navigate)({ update: refresh, result: saved });
		expect(steps).toEqual(['navigated', 'refreshed']);
	});

	it('is no longer saving once both are done', async () => {
		const tracker = new FormTracker();
		const settled = submitWith(tracker, () => Promise.resolve());
		expect(tracker.isSaving).toBe(true);
		await settled({ update: () => Promise.resolve(), result: saved });
		expect(tracker.isSaving).toBe(false);
	});
});
