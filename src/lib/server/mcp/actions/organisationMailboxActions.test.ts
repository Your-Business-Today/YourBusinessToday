import { beforeEach, describe, expect, it, vi } from 'vitest';
import { organisationMailboxActions } from './organisationMailboxActions';
import { organisationMailboxRefusals } from '$lib/data/organisationMailboxRules';
import { noSuchOrganisation, notAnOrganisationManager } from '../organisationAccess';
import type { McpCaller } from '../resolveMcpCaller';

const caller = { accountId: 'person-1', supabase: {}, isStaff: false } as unknown as McpCaller;
const acme = { id: '11111111-1111-1111-1111-111111111111', name: 'Acme Plumbing' };
const office = 'office@acmeplumbing.co.uk';

const { reaching, managing, naming, listing, finding } = vi.hoisted(() => ({
	reaching: vi.fn(),
	managing: vi.fn(),
	naming: vi.fn(),
	listing: vi.fn(),
	finding: vi.fn()
}));
vi.mock('../organisationAccess', async (original) => ({
	...(await original<typeof import('../organisationAccess')>()),
	reachableOrganisation: reaching,
	manageableOrganisation: managing
}));
vi.mock('$lib/server/organisationMailboxes/organisationMailboxes', () => ({ nameOrganisationMailbox: naming, listOrganisationMailboxes: listing }));
vi.mock('$lib/server/organisationMailboxes/findOrganisationRecordsForEmail', () => ({ findOrganisationRecordsForEmail: finding }));

function run(actionName: string, input: Record<string, unknown>) {
	const action = organisationMailboxActions.find((candidate) => candidate.name === actionName);
	return action!.run(caller, input);
}

describe("naming an organisation's mailbox for triage", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		managing.mockResolvedValue(acme);
	});

	it('names it in lower case for the organisation, as the caller', async () => {
		naming.mockResolvedValue({ id: 'm1', organisationId: acme.id, mailbox: office, namedAt: '2026-12-16T15:00:00Z' });
		const answer = String(await run('name_organisation_mailbox', { organisationId: acme.id, mailbox: ' Office@AcmePlumbing.co.uk ' }));
		expect(naming).toHaveBeenCalledWith(caller.supabase, acme.id, office, 'person-1');
		expect(answer).toContain(`Triage ${office}`);
	});

	it('refuses an address that does not fit, a mailbox another organisation named, and someone who does not manage it', async () => {
		expect(await run('name_organisation_mailbox', { organisationId: acme.id, mailbox: 'office' })).toBe(organisationMailboxRefusals.mailbox);
		naming.mockResolvedValue(null);
		expect(await run('name_organisation_mailbox', { organisationId: acme.id, mailbox: office })).toBe(organisationMailboxRefusals.takenElsewhere);
		managing.mockResolvedValue(null);
		expect(await run('name_organisation_mailbox', { organisationId: acme.id, mailbox: office })).toBe(notAnOrganisationManager);
	});
});

describe("reading an organisation's mailboxes and records", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		reaching.mockResolvedValue(acme);
	});

	it('lists the named mailboxes', async () => {
		listing.mockResolvedValue([{ id: 'm1', organisationId: acme.id, mailbox: office, namedAt: '2026-12-16T15:00:00Z' }]);
		expect(String(await run('list_organisation_mailboxes', { organisationId: acme.id }))).toContain(office);
	});

	it('gives each address with the record kind and id to file under', async () => {
		const match = { kind: 'supplier', id: 's1', name: 'Pipe Supplies', email: 'sales@pipesupplies.com', website: '', matchedBy: 'address' };
		finding.mockResolvedValue([{ address: 'sales@pipesupplies.com', matches: [match] }, { address: 'x@unknown.com', matches: [] }]);
		const answer = String(await run('find_organisation_records_for_email', { organisationId: acme.id, addresses: ['Sales@PipeSupplies.com', 'x@unknown.com'] }));
		expect(finding).toHaveBeenCalledWith(caller.supabase, acme.id, ['sales@pipesupplies.com', 'x@unknown.com']);
		expect(answer).toContain('recordKind supplier, recordId s1');
		expect(answer).toContain('x@unknown.com: nobody the organisation holds');
	});

	it('refuses an organisation the caller is not on', async () => {
		reaching.mockResolvedValue(null);
		expect(await run('list_organisation_mailboxes', { organisationId: acme.id })).toBe(noSuchOrganisation);
		expect(await run('find_organisation_records_for_email', { organisationId: acme.id, addresses: [office] })).toBe(noSuchOrganisation);
	});
});
