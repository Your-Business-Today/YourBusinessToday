import { describe, expect, it } from 'vitest';
import { recordNewsletterSignUp } from './newsletterSignUps';
import { newsletterConsentWording } from '$lib/data/newsletterSignUp';
import type { SupabaseClient } from '@supabase/supabase-js';

describe('signing up for YBT Weekly', () => {
	it('keeps the address with the words it agreed to, and puts someone who had left back on the list', async () => {
		const upserts: [Record<string, unknown>, Record<string, unknown>][] = [];
		const upsert = async (row: Record<string, unknown>, options: Record<string, unknown>) => {
			upserts.push([row, options]);
			return { error: null };
		};
		const service = { from: () => ({ upsert }) } as unknown as SupabaseClient;
		await recordNewsletterSignUp(service, 'reader@example.com');
		const [row, options] = upserts[0];
		expect(row).toMatchObject({ email: 'reader@example.com', consent_wording: newsletterConsentWording, unsubscribed_at: null });
		expect(options).toEqual({ onConflict: 'email' });
	});
});
