import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const organisationId = '33333333-3333-4333-8333-333333333333';
const leadId = '11111111-1111-4111-8111-111111111111';
const registerKeeperId = '44444444-4444-4444-8444-444444444444';
const unlinked = { accountId: 'sam', organisationId, companyNumber: '01234567', companyName: 'ACME LTD', isLinked: false };

const doubles = vi.hoisted(() => ({
	readBusiness: vi.fn(),
	openLeadOrganisation: vi.fn(),
	createClient: vi.fn()
}));
const updates = vi.hoisted(() => [] as Record<string, unknown>[]);

vi.mock('$lib/server/payments/supabaseServiceClient', () => ({
	supabaseServiceClient: () => ({
		from: () => ({
			update: (row: Record<string, unknown>) => ({
				eq: async () => {
					updates.push(row);
					return { error: null };
				}
			})
		})
	})
}));
vi.mock('./selfDeclaredBusinessRecord', () => ({
	selfDeclaredBusinessesTable: 'self_declared_businesses',
	readSelfDeclaredBusinessOf: doubles.readBusiness
}));
vi.mock('$lib/server/onboarding/openLeadOrganisation', () => ({ openLeadOrganisation: doubles.openLeadOrganisation }));
vi.mock('$lib/server/clients/createClient', () => ({ createClient: doubles.createClient }));

const { addSelfConnectedAsLead, linkSelfConnectedToLead, selfConnectedRefusals } = await import('./linkSelfConnectedBusiness');

const link = { organisationId, clientId: leadId, actorAccountId: 'staff-1' };
const opened = { companyName: 'Acme', organisation: { id: organisationId, name: 'ACME LTD', clientId: leadId }, opening: 'linked' };

describe('staff putting a business that connected by itself on the Leads register', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		updates.length = 0;
		doubles.readBusiness.mockResolvedValue(unlinked);
		doubles.openLeadOrganisation.mockResolvedValue(opened);
		doubles.createClient.mockResolvedValue(leadId);
	});

	it('links its organisation to the lead, so its brain is the lead’s, and lets its login go', async () => {
		const linked = await linkSelfConnectedToLead(link);
		expect(doubles.openLeadOrganisation).toHaveBeenCalledWith(link);
		expect(linked).toEqual({ companyName: 'ACME LTD', organisationId, leadId, leadName: 'Acme' });
		expect(updates).toEqual([expect.objectContaining({ linked_by: 'staff-1', linked_at: expect.any(String) })]);
	});

	it('leaves the business held when the lead already has an organisation of its own', async () => {
		const companyHasAnother = { refusal: 'Acme already has its own organisation.' };
		doubles.openLeadOrganisation.mockResolvedValue(companyHasAnother);
		expect(await linkSelfConnectedToLead(link)).toEqual(companyHasAnother);
		expect(updates).toEqual([]);
	});

	it('refuses an organisation no business opened for itself, and one already linked', async () => {
		doubles.readBusiness.mockResolvedValue(null);
		expect(await linkSelfConnectedToLead(link)).toEqual(selfConnectedRefusals.notSelfConnected);
		doubles.readBusiness.mockResolvedValue({ ...unlinked, isLinked: true });
		expect(await linkSelfConnectedToLead(link)).toEqual(selfConnectedRefusals.alreadyLinked);
		expect(doubles.openLeadOrganisation).not.toHaveBeenCalled();
	});

	it('adds it as a new lead marked as connected by itself, kept on Your Business Today’s register, then links it', async () => {
		const supabase = {} as SupabaseClient;
		const addition = { supabase, organisationId, keptByOrganisationId: registerKeeperId, actorAccountId: 'staff-1' };
		await addSelfConnectedAsLead(addition);
		const seed = { name: 'ACME LTD', website: '', ownerId: 'staff-1', keptByOrganisationId: registerKeeperId, source: 'self_connected' };
		expect(doubles.createClient).toHaveBeenCalledWith(supabase, seed, 'staff-1');
		expect(doubles.openLeadOrganisation).toHaveBeenCalledWith(link);
	});
});
