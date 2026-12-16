import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mailboxKeeperFor } from './mailboxOrganisation';
import { organisationMailboxRefusals } from '$lib/data/organisationMailboxRules';
import type { McpCaller } from '$lib/server/mcp/resolveMcpCaller';

const staff = { supabase: {}, isStaff: true } as unknown as McpCaller;
const member = { supabase: {}, isStaff: false } as unknown as McpCaller;
const acme = { id: '11111111-1111-1111-1111-111111111111', name: 'Acme Plumbing' };
const office = 'office@acmeplumbing.co.uk';

const { naming, reaching } = vi.hoisted(() => ({ naming: vi.fn(), reaching: vi.fn() }));
vi.mock('./organisationMailboxes', () => ({ findMailboxOrganisationId: naming }));
vi.mock('$lib/server/mcp/organisationAccess', () => ({ reachableOrganisation: reaching }));

describe('whose mailbox is being triaged', () => {
	beforeEach(() => vi.clearAllMocks());

	it.each([
		['staff, a mailbox nobody named', staff, null, null, { organisation: null, organisationId: null }],
		['a member, a mailbox nobody named', member, null, null, organisationMailboxRefusals.notNamed],
		['a member, their organisation’s mailbox', member, acme.id, acme, { organisation: acme, organisationId: acme.id }],
		['someone off the organisation that named it', member, acme.id, null, organisationMailboxRefusals.notNamed]
	])('%s', async (_case, caller, namedBy, reached, expected) => {
		naming.mockResolvedValue(namedBy);
		reaching.mockResolvedValue(reached);
		expect(await mailboxKeeperFor(caller, office)).toEqual(expected);
	});
});
