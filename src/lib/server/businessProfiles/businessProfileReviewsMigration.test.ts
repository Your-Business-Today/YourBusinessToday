import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { reviewLimits } from '$lib/data/businessProfiles/businessProfileReview';

const migration = readFileSync('migrations/0500_business_profile_reviews.sql', 'utf8');
const statements = migration.replace(/--.*$/gm, '');

describe('the reviews migration holds the same limits as the service', () => {
	it('creates one table of its own and drops nothing', () => {
		const created = [...statements.matchAll(/create table if not exists public\.(\w+)/g)].map((match) => match[1]);
		expect(created).toEqual(['business_profile_reviews']);
		expect(statements).not.toMatch(/drop (table|column|function|trigger)/i);
	});

	it('limits the stars, the words and the name as the form and the connector do, one review per reviewer', () => {
		expect(statements).toContain(`rating between ${reviewLimits.fewestStars} and ${reviewLimits.mostStars}`);
		expect(statements).toContain(`char_length(words) between 1 and ${reviewLimits.longestWords}`);
		expect(statements).toContain(`char_length(reviewer_name) between 1 and ${reviewLimits.longestReviewerName}`);
		expect(statements).toContain('unique (organisation_id, reviewer_account_id)');
	});

	it('lets only someone outside the organisation review a published profile, as themselves', () => {
		expect(statements).toContain('reviewer_account_id = auth.uid()');
		expect(statements).toContain('and not exists (select 1 from public.organisation_members member');
		expect(statements).toContain('profile.is_published');
	});
});
