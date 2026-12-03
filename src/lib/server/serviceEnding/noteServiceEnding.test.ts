import { beforeEach, describe, expect, it, vi } from 'vitest';
import { clearConfirmations, confirmationsService, heldConfirmations, upsertedConfirmations } from './confirmationsTable.fixture';

const world = vi.hoisted(() => ({ schedules: [] as { frequency: string; nextInvoiceDate: string; endsOn: string | null }[], billedOrganisationId: 'org-client' as string | null }));

vi.mock('$lib/server/books/customers', () => ({ findCustomer: async () => ({ id: 'customer-1', billedOrganisationId: world.billedOrganisationId }) }));
vi.mock('$lib/server/books/billingSchedules', () => ({ findBillingSchedules: async () => world.schedules }));
vi.mock('$lib/server/organisations/getOrganisation', () => ({ getOrganisation: async () => ({ id: 'org-client', name: 'Prentice Glass' }) }));
vi.mock('./draftServiceEndConfirmation', () => ({ draftServiceEndConfirmation: async () => ({ state: 'drafted', subject: 'Your Business Today: confirmation' }) }));

const { noteServiceEnding } = await import('./noteServiceEnding');

const monthly = (endsOn: string | null) => ({ frequency: 'monthly', nextInvoiceDate: '2026-12-01', endsOn });

describe('a billing schedule given its last date', () => {
	beforeEach(() => {
		clearConfirmations();
		world.billedOrganisationId = 'org-client';
	});

	it('drafts the client confirmation once every schedule billing it ends', async () => {
		world.schedules = [monthly('2026-12-31'), monthly('2027-01-31')];
		await noteServiceEnding(confirmationsService(), 'books-ybt', 'customer-1');
		expect(upsertedConfirmations).toEqual([{ organisation_id: 'org-client', ends_on: '2027-01-31', state: 'drafted', subject: 'Your Business Today: confirmation' }]);
	});

	it('drafts nothing while another schedule runs on', async () => {
		world.schedules = [monthly('2026-12-31'), monthly(null)];
		await noteServiceEnding(confirmationsService(), 'books-ybt', 'customer-1');
		expect(upsertedConfirmations).toEqual([]);
	});

	it('drafts nothing for a customer that stands for no organisation', async () => {
		world.billedOrganisationId = null;
		world.schedules = [monthly('2026-12-31')];
		await noteServiceEnding(confirmationsService(), 'books-ybt', 'customer-1');
		expect(upsertedConfirmations).toEqual([]);
	});

	it('withdraws an unsent draft for an end date that has moved, and leaves a sent one as it was', async () => {
		heldConfirmations.push({ id: 'old-draft', organisation_id: 'org-client', ends_on: '2026-11-30', state: 'drafted', recorded_at: '2026-11-01T09:00:00Z' });
		heldConfirmations.push({ id: 'old-sent', organisation_id: 'org-client', ends_on: '2026-10-31', state: 'sent', recorded_at: '2026-10-01T09:00:00Z' });
		world.schedules = [monthly('2026-12-31')];
		await noteServiceEnding(confirmationsService(), 'books-ybt', 'customer-1');
		expect(heldConfirmations.map((row) => row.state)).toEqual(['withdrawn', 'sent']);
		expect(upsertedConfirmations.map((row) => row.ends_on)).toEqual(['2026-12-31']);
	});

	it('leaves a draft already made for the same end date alone', async () => {
		heldConfirmations.push({ id: 'draft', organisation_id: 'org-client', ends_on: '2026-12-31', state: 'drafted', recorded_at: '2026-11-01T09:00:00Z' });
		world.schedules = [monthly('2026-12-31')];
		await noteServiceEnding(confirmationsService(), 'books-ybt', 'customer-1');
		expect(upsertedConfirmations).toEqual([]);
	});
});
