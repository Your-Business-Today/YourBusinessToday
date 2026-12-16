import { beforeEach, describe, expect, it, vi } from 'vitest';
import { organisationEmailFilingActions, organisationFilingRefusals } from './organisationEmailFilingActions';
import { organisationMailboxRefusals } from '$lib/data/organisationMailboxRules';
import type { McpCaller } from '../resolveMcpCaller';

const caller = { accountId: 'person-1', supabase: {}, isStaff: false } as unknown as McpCaller;
const acme = { id: '11111111-1111-1111-1111-111111111111', name: 'Acme Plumbing' };
const other = { id: '22222222-2222-2222-2222-222222222222', name: 'Other Ltd' };
const supplierId = '33333333-3333-3333-3333-333333333333';
const email = {
	organisationId: acme.id,
	recordKind: 'supplier',
	recordId: supplierId,
	mailbox: 'Office@AcmePlumbing.co.uk',
	messageId: '18c2f0a9b1d3e4f5',
	threadId: '18c2f0a9b1d3e4f0',
	direction: 'received',
	from: 'sales@pipesupplies.com',
	subject: 'Price list',
	sentAt: '2026-12-16T09:30:00Z',
	summary: 'New price list from January.'
};

const { reaching, keeping, filing } = vi.hoisted(() => ({ reaching: vi.fn(), keeping: vi.fn(), filing: vi.fn() }));
vi.mock('../organisationAccess', async (original) => ({ ...(await original<typeof import('../organisationAccess')>()), reachableOrganisation: reaching }));
vi.mock('$lib/server/organisationMailboxes/mailboxOrganisation', () => ({ mailboxKeeperFor: keeping }));
vi.mock('$lib/server/organisationMailboxes/fileEmailToOrganisationRecord', async (original) => ({
	...(await original<typeof import('$lib/server/organisationMailboxes/fileEmailToOrganisationRecord')>()),
	fileEmailToOrganisationRecord: filing
}));

const [fileAction] = organisationEmailFilingActions;
const run = (input: Record<string, unknown>) => fileAction.run(caller, input);

describe("filing an email under an organisation's own record", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		reaching.mockResolvedValue(acme);
		keeping.mockResolvedValue({ organisation: acme, organisationId: acme.id });
	});

	it('files it under the supplier, from the mailbox the organisation named', async () => {
		filing.mockResolvedValue({ recordName: 'Pipe Supplies', id: 'f1', isAlreadyFiled: false });
		const answer = String(await run(email));
		expect(keeping).toHaveBeenCalledWith(caller, 'office@acmeplumbing.co.uk');
		const filingGiven = expect.objectContaining({ organisationId: acme.id, kind: 'supplier', recordId: supplierId });
		expect(filing).toHaveBeenCalledWith(caller.supabase, filingGiven, 'person-1');
		expect(answer).toContain('Filed under supplier Pipe Supplies');
	});

	it('refuses a mailbox named by another organisation, an unknown kind and a record the organisation does not hold', async () => {
		keeping.mockResolvedValue({ organisation: other, organisationId: other.id });
		expect(await run(email)).toBe(organisationMailboxRefusals.notNamed);
		keeping.mockResolvedValue({ organisation: acme, organisationId: acme.id });
		expect(await run({ ...email, recordKind: 'partner' })).toBe(organisationFilingRefusals.recordKind);
		filing.mockResolvedValue(null);
		expect(await run(email)).toBe(organisationFilingRefusals.noSuchRecord);
	});
});
