import { beforeEach, describe, expect, it, vi } from 'vitest';
import { businessProfileActions } from './businessProfileActions';
import { reviewRefusals } from '$lib/data/businessProfiles/businessProfileReview';
import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
import type { McpCaller } from '../resolveMcpCaller';

const harbourId = '11111111-1111-1111-1111-111111111111';
const otherId = '22222222-2222-2222-2222-222222222222';
const caller = { accountId: 'person-1', isStaff: false, organisationMemberships: [{ organisationId: otherId, accountId: 'person-1', isManager: true }] } as unknown as McpCaller;
const published = { organisationId: harbourId, tradingName: 'Harbour Lane Builders', skills: ['builder'], isPublished: true, contactEmail: '', contactPhone: '', website: '', description: '' } as unknown as BusinessProfile;
const keptRow = { id: 'r1', organisation_id: harbourId, reviewer_account_id: 'person-1', reviewer_name: 'Sam Carter', rating: 5, words: 'Tidy work.', written_at: '2026-12-17T09:00:00Z' };

const { reading, reaching, upserting, reviews } = vi.hoisted(() => ({ reading: vi.fn(), reaching: vi.fn(), upserting: vi.fn(), reviews: vi.fn() }));
vi.mock('$lib/server/businessProfiles/readBusinessProfiles', () => ({ readBusinessProfile: reading, readPublishedBusinessProfiles: vi.fn() }));
vi.mock('$lib/server/businessProfiles/readProfileReviews', () => ({ readProfileReviews: reviews, readReviewSummaries: vi.fn() }));
vi.mock('$lib/server/accounts/getAccountsById', () => ({ getAccountsById: async () => [{ id: 'person-1', name: 'Sam Carter', email: '' }] }));
vi.mock('../organisationAccess', async (original) => ({ ...(await original<typeof import('../organisationAccess')>()), reachableOrganisation: reaching }));
caller.supabase = { from: () => ({ upsert: upserting }) } as unknown as McpCaller['supabase'];

function run(actionName: string, input: Record<string, unknown>) {
	const action = businessProfileActions.find((candidate) => candidate.name === actionName);
	return action!.run(caller, input);
}

describe('reviewing a business profile', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		reading.mockResolvedValue(published);
		upserting.mockReturnValue({ select: () => ({ single: async () => ({ data: keptRow, error: null }) }) });
	});

	it('keeps one review per reviewer, signed with their name', async () => {
		const answer = String(await run('review_business_profile', { organisationId: harbourId, rating: 5, words: 'Tidy work.' }));
		const reviewKept = expect.objectContaining({ organisation_id: harbourId, reviewer_account_id: 'person-1', reviewer_name: 'Sam Carter', rating: 5 });
		expect(upserting).toHaveBeenCalledWith(reviewKept, { onConflict: 'organisation_id,reviewer_account_id' });
		expect(answer).toContain('5 stars from Sam Carter');
	});

	it('refuses stars out of range, a review of your own organisation and an unpublished profile', async () => {
		expect(await run('review_business_profile', { organisationId: harbourId, rating: 9, words: 'Good' })).toBe(reviewRefusals.ratingOutOfRange);
		expect(await run('review_business_profile', { organisationId: otherId, rating: 5, words: 'Good' })).toBe(reviewRefusals.ownOrganisation);
		reading.mockResolvedValue({ ...published, isPublished: false });
		expect(await run('review_business_profile', { organisationId: harbourId, rating: 5, words: 'Good' })).toBe(reviewRefusals.notPublished);
		expect(upserting).not.toHaveBeenCalled();
	});
});

describe('reading a business profile', () => {
	beforeEach(() => vi.clearAllMocks());

	it('gives a published profile with its reviews', async () => {
		reading.mockResolvedValue(published);
		reviews.mockResolvedValue([{ id: 'r1', organisationId: harbourId, reviewerAccountId: 'p2', reviewerName: 'Ann Lee', rating: 4, words: 'On time.', writtenAt: '2026-12-16' }]);
		const answer = String(await run('read_business_profile', { organisationId: harbourId }));
		expect(answer).toContain('Reviews: 4 stars from 1 review');
		expect(answer).toContain('4 stars from Ann Lee, 2026-12-16: On time.');
	});

	it("keeps an unpublished profile from anyone outside the organisation", async () => {
		reading.mockResolvedValue({ ...published, isPublished: false });
		reaching.mockResolvedValue(null);
		expect(String(await run('read_business_profile', { organisationId: harbourId }))).toContain('no business profile you can read');
	});
});
