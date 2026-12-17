import { beforeEach, describe, expect, it, vi } from 'vitest';
import { businessProfileActions } from './businessProfileActions';
import { businessProfileRefusals } from '$lib/data/businessProfiles/businessProfileRefusals';
import { notAnOrganisationManager } from '../organisationAccess';
import type { BusinessProfile } from '$lib/data/businessProfiles/businessProfile';
import type { McpCaller } from '../resolveMcpCaller';

const caller = { accountId: 'person-1', supabase: {}, isStaff: false } as unknown as McpCaller;
const harbour = { id: '11111111-1111-1111-1111-111111111111', name: 'Harbour Lane Ltd' };
const london = { name: 'London', latitude: 51.5072, longitude: -0.1276 };
const given = { organisationId: harbour.id, tradingName: 'Harbour Lane Builders', skills: ['builder'], areaServed: 'London', travelsMiles: 20 };
const profile: BusinessProfile = {
	organisationId: harbour.id,
	tradingName: 'Harbour Lane Builders',
	description: '',
	skills: ['builder'],
	areaServed: 'London',
	travelsMiles: 20,
	contactEmail: 'hello@harbourlane.example',
	contactPhone: '',
	website: '',
	isPublished: true,
	updatedAt: '2026-12-17T09:00:00Z',
	latitude: 51.51,
	longitude: -0.12
};

const { managing, placing, upserting, published } = vi.hoisted(() => ({ managing: vi.fn(), placing: vi.fn(), upserting: vi.fn(), published: vi.fn() }));
vi.mock('../organisationAccess', async (original) => ({ ...(await original<typeof import('../organisationAccess')>()), manageableOrganisation: managing }));
vi.mock('$lib/server/postcodes/lookupPlace', () => ({ lookupPlace: placing }));
vi.mock('$lib/server/businessProfiles/readBusinessProfiles', () => ({ readPublishedBusinessProfiles: published, readBusinessProfile: vi.fn() }));
vi.mock('$lib/server/businessProfiles/readProfileReviews', () => ({ readReviewSummaries: async () => new Map([[harbour.id, { averageRating: 4.5, reviewCount: 2 }]]), readProfileReviews: vi.fn() }));
caller.supabase = { from: () => ({ upsert: upserting }) } as unknown as McpCaller['supabase'];

function run(actionName: string, input: Record<string, unknown>) {
	const action = businessProfileActions.find((candidate) => candidate.name === actionName);
	return action!.run(caller, input);
}

describe("saving an organisation's business profile", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		managing.mockResolvedValue(harbour);
		placing.mockResolvedValue(london);
		const row = { organisation_id: harbour.id, trading_name: given.tradingName, description: '', skills: given.skills, area_served: 'London', latitude: 51.5, longitude: -0.12, travels_miles: 20, contact_email: '', contact_phone: '', website: '', is_published: false, updated_at: '2026-12-17T09:00:00Z' };
		upserting.mockReturnValue({ select: () => ({ single: async () => ({ data: row, error: null }) }) });
	});

	it('keeps it placed where its area was found, by the manager saving it', async () => {
		const answer = String(await run('save_business_profile', given));
		const keptRow = expect.objectContaining({ organisation_id: harbour.id, latitude: london.latitude, updated_by: 'person-1', skills: ['builder'] });
		expect(upserting).toHaveBeenCalledWith(keptRow, expect.anything());
		expect(answer).toContain('Harbour Lane Builders');
		expect(answer).toContain('not published');
	});

	it('refuses someone who does not manage it, a value that does not fit and a place not on the map', async () => {
		expect(await run('save_business_profile', { ...given, travelsMiles: 500 })).toBe(businessProfileRefusals.travelsMilesOutOfRange);
		placing.mockResolvedValue(null);
		expect(await run('save_business_profile', given)).toBe(businessProfileRefusals.areaServedNotFound);
		managing.mockResolvedValue(null);
		expect(await run('save_business_profile', given)).toBe(notAnOrganisationManager);
		expect(upserting).not.toHaveBeenCalled();
	});
});

describe('recommending businesses for a skill in a place', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		placing.mockResolvedValue(london);
	});

	it('gives the published businesses that travel there, with the id to read each by', async () => {
		published.mockResolvedValue([profile]);
		const answer = String(await run('find_business_profiles', { skill: 'builder', place: 'London' }));
		expect(answer).toContain(`Harbour Lane Builders (organisationId ${harbour.id})`);
		expect(answer).toContain('hello@harbourlane.example');
		expect(answer).toContain('4.5 stars from 2 reviews');
	});

	it('says when nobody offers it there, and refuses a search with no skill or an unknown place', async () => {
		published.mockResolvedValue([]);
		expect(await run('find_business_profiles', { skill: 'roofer', place: 'London' })).toBe('No published business offers roofer and travels to London yet.');
		expect(await run('find_business_profiles', { skill: '', place: 'London' })).toBe(businessProfileRefusals.skillMissing);
		placing.mockResolvedValue(null);
		expect(await run('find_business_profiles', { skill: 'builder', place: 'Nowhere' })).toBe(businessProfileRefusals.placeNotFound);
	});
});
