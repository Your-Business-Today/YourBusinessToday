import { describe, expect, it, vi } from 'vitest';
import { readUnsubscribeLink, unsubscribeFromNewsletter } from './unsubscribeFromNewsletter';
import type { SupabaseClient } from '@supabase/supabase-js';

function serviceUpdating(onUpdate: (values: Record<string, unknown>) => void): SupabaseClient {
	const update = (values: Record<string, unknown>) => {
		onUpdate(values);
		return { eq: async () => ({ error: null }) };
	};
	return { from: () => ({ update }) } as unknown as SupabaseClient;
}

describe('leaving YBT Weekly by a subscriber’s own link', () => {
	it('names nobody for a token that is not a token, without asking the database', async () => {
		const from = vi.fn();
		expect(await readUnsubscribeLink({ from } as unknown as SupabaseClient, 'not-a-token')).toBeNull();
		expect(from).not.toHaveBeenCalled();
	});

	it('records when the subscriber left', async () => {
		const updates: Record<string, unknown>[] = [];
		await unsubscribeFromNewsletter(serviceUpdating((values) => updates.push(values)), { signUpId: 'sign-up-1', hasLeft: false });
		expect(updates[0]).toHaveProperty('unsubscribed_at');
	});

	it('keeps the first date when the link is pressed again', async () => {
		const updates: Record<string, unknown>[] = [];
		await unsubscribeFromNewsletter(serviceUpdating((values) => updates.push(values)), { signUpId: 'sign-up-1', hasLeft: true });
		expect(updates).toEqual([]);
	});
});
