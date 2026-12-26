import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { keptMessage } from '$lib/data/phoneLines/receptionist/callerMessage.fixture';

const world = vi.hoisted(() => ({ modules: vi.fn(), recent: null as object | null, insert: vi.fn(), person: vi.fn(), affiliate: vi.fn(), event: vi.fn() }));
vi.mock('$lib/server/organisations/getSwitchedOnModules', () => ({ getSwitchedOnModules: world.modules }));
vi.mock('$lib/server/people/addPerson', () => ({ addPerson: world.person }));
vi.mock('$lib/server/clients/affiliatePersonWithClient', () => ({ affiliatePersonWithClient: world.affiliate }));
vi.mock('$lib/server/clients/recordClientEvent', () => ({ recordClientEvent: world.event }));

const { recordPhoneLead } = await import('./recordPhoneLead');

const search = { eq: () => search, gt: () => search, limit: () => search, maybeSingle: async () => ({ data: world.recent, error: null }) };
const service = { from: () => ({ select: () => search, insert: world.insert }) } as unknown as SupabaseClient;

beforeEach(() => {
	vi.clearAllMocks();
	world.modules.mockResolvedValue(['sales']);
	world.recent = null;
	world.insert.mockResolvedValue({ error: null });
	world.person.mockResolvedValue({ personId: 'person' });
});

describe('a new customer on the phone', () => {
	it("is a lead on the company's own register, with the caller as its contact", async () => {
		expect(await recordPhoneLead(service, 'company', keptMessage)).toBe('message');
		expect(world.insert).toHaveBeenCalledWith({
			id: 'message', name: 'Northgate Lettings', lifecycle_stage: 'lead', lead_source: 'phone_call', kept_by_organisation_id: 'company'
		});
		expect(world.affiliate).toHaveBeenCalledWith(service, expect.objectContaining({ personId: 'person', clientId: 'message' }));
	});

	it('is the lead already there when they rang in the last week or it was added by an earlier try', async () => {
		world.recent = { id: 'recent' };
		expect(await recordPhoneLead(service, 'company', keptMessage)).toBe('recent');
		expect(world.insert).not.toHaveBeenCalled();
		world.recent = null;
		world.insert.mockResolvedValue({ error: { code: '23505' } });
		expect(await recordPhoneLead(service, 'company', keptMessage)).toBe('message');
		expect(world.person).not.toHaveBeenCalled();
	});

	it('is no lead for a company without Sales', async () => {
		world.modules.mockResolvedValue([]);
		expect(await recordPhoneLead(service, 'company', keptMessage)).toBeNull();
		expect(world.insert).not.toHaveBeenCalled();
	});
});
