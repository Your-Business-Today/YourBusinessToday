import { beforeEach, describe, expect, it, vi } from 'vitest';
import { skillSwapRefusals, type SkillSwapAd, type SkillSwapOffer } from '$lib/data/skillSwaps/skillSwap';
import type { McpCaller } from '../resolveMcpCaller';
import { skillSwapActions } from './skillSwapActions';

const roofing = '11111111-1111-1111-1111-111111111111';
const gutters = '22222222-2222-2222-2222-222222222222';
const adId = '33333333-3333-3333-3333-333333333333';
const offerId = '44444444-4444-4444-4444-444444444444';
const managerOf = (organisationId: string) =>
	({ accountId: 'person-1', isStaff: false, organisationMemberships: [{ organisationId, accountId: 'person-1', isManager: true }] }) as unknown as McpCaller;
const openAd: SkillSwapAd = { id: adId, organisationId: roofing, tradingName: 'Clifton Roofing', offering: 'I will paint your roof', area: 'Bristol', postedAt: '2026-12-17', closedAt: null, acceptedOfferId: null };
const offer: SkillSwapOffer = { id: offerId, adId, organisationId: gutters, tradingName: 'Gutter Guys', offering: 'I will clean your gutters', offeredAt: '2026-12-17' };
const keptAd = { id: adId, organisation_id: roofing, offering: 'I will paint your roof', area: 'Bristol', posted_at: '2026-12-17', closed_at: null, accepted_offer_id: null, business_profiles: { trading_name: 'Clifton Roofing' } };

const { profile, ad, offers, writing } = vi.hoisted(() => ({ profile: vi.fn(), ad: vi.fn(), offers: vi.fn(), writing: vi.fn() }));
vi.mock('$lib/server/businessProfiles/readBusinessProfiles', () => ({ readBusinessProfile: profile, readPublishedBusinessProfiles: vi.fn() }));
vi.mock('$lib/server/skillSwaps/readSkillSwaps', () => ({ readSkillSwapAd: ad, readSkillSwapOffers: offers, readOpenSkillSwapAds: async () => [openAd] }));

function run(caller: McpCaller, actionName: string, input: Record<string, unknown>) {
	const supabase = { from: () => ({ insert: writing, update: writing }) };
	const action = skillSwapActions.find((candidate) => candidate.name === actionName);
	return action!.run({ ...caller, supabase } as unknown as McpCaller, input);
}

describe('the skill swap board through the connector', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		profile.mockImplementation(async (_supabase, organisationId: string) => ({ organisationId, isPublished: true }));
		ad.mockResolvedValue(openAd);
		offers.mockResolvedValue([offer]);
	});

	it('posts an ad for a business the person manages', async () => {
		writing.mockReturnValue({ select: () => ({ single: async () => ({ data: keptAd, error: null }) }) });
		const answer = String(await run(managerOf(roofing), 'post_skill_swap_ad', { organisationId: roofing, offering: 'I will paint your roof', area: 'Bristol' }));
		expect(writing).toHaveBeenCalledWith({ organisation_id: roofing, offering: 'I will paint your roof', area: 'Bristol', posted_by: 'person-1' });
		expect(answer).toContain('Clifton Roofing');
	});

	it('refuses an ad for a business the person does not manage, or one with no published profile', async () => {
		expect(await run(managerOf(gutters), 'post_skill_swap_ad', { organisationId: roofing, offering: 'Roofs', area: 'Bristol' })).toBe(skillSwapRefusals.notTrading);
		profile.mockResolvedValue({ organisationId: roofing, isPublished: false });
		expect(await run(managerOf(roofing), 'post_skill_swap_ad', { organisationId: roofing, offering: 'Roofs', area: 'Bristol' })).toBe(skillSwapRefusals.notTrading);
		expect(writing).not.toHaveBeenCalled();
	});

	it('refuses an offer on your own ad and on a swapped one', async () => {
		expect(await run(managerOf(roofing), 'offer_on_skill_swap_ad', { adId, organisationId: roofing, offering: 'Gutters' })).toBe(skillSwapRefusals.ownAd);
		ad.mockResolvedValue({ ...openAd, closedAt: '2026-12-17' });
		expect(await run(managerOf(gutters), 'offer_on_skill_swap_ad', { adId, organisationId: gutters, offering: 'Gutters' })).toBe(skillSwapRefusals.adClosed);
		expect(writing).not.toHaveBeenCalled();
	});

	it('lets only the poster accept, and then both sides see who they swapped with', async () => {
		expect(await run(managerOf(gutters), 'accept_skill_swap_offer', { adId, offerId })).toBe(skillSwapRefusals.notThePoster);
		writing.mockReturnValue({ eq: () => ({ is: () => ({ select: () => ({ maybeSingle: async () => ({ data: keptAd, error: null }) }) }) }) });
		ad.mockResolvedValueOnce(openAd).mockResolvedValue({ ...openAd, closedAt: '2026-12-17', acceptedOfferId: offerId });
		const answer = String(await run(managerOf(roofing), 'accept_skill_swap_offer', { adId, offerId }));
		expect(writing).toHaveBeenCalledWith(expect.objectContaining({ accepted_offer_id: offerId }));
		expect(answer).toContain('Swapped with Gutter Guys');
		expect(String(await run(managerOf(gutters), 'read_skill_swap_ad', { adId }))).toContain('Swapped with Gutter Guys');
	});

	it('keeps the offers from a business on neither side', async () => {
		const answer = String(await run(managerOf('55555555-5555-5555-5555-555555555555'), 'read_skill_swap_ad', { adId }));
		expect(answer).toContain('No offers you can see yet.');
	});
});
