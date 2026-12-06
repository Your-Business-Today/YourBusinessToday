import { beforeEach, describe, expect, it, vi } from 'vitest';
import { answerConnectorPost } from './connectorDoor';
import { answerMcpRequest } from './mcpMethods';
import { companyAddressRefusal } from './companyConnection';
import { companyConnectorDoor, plainConnectorDoor } from './connectorDoors';
import { describeContext } from './describeContext';
import { resolveMcpCaller, type McpCaller } from './resolveMcpCaller';

const quarryhill = { id: '9b2d4e60-0000-4000-8000-000000000021', name: 'Quarryhill Stoneworks' };
const fernleaId = '9b2d4e60-0000-4000-8000-000000000022';

vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));
vi.mock('./resolveMcpCaller', () => ({ resolveMcpCaller: vi.fn() }));
vi.mock('./termsGate', () => ({ refusalUntilTermsAccepted: async () => null }));
vi.mock('./mcpMethods', () => ({ answerMcpRequest: vi.fn(async () => ({ result: 'answered' })) }));
vi.mock('./domainRunLine', () => ({ domainRunLine: async () => null }));
vi.mock('./clientContactAccess', () => ({ clientContactsOf: async () => [] }));
vi.mock('$lib/server/organisations/getOrganisations', () => ({ getOrganisations: async () => [quarryhill] }));
vi.mock('$lib/server/organisations/getOrganisation', () => ({
	getOrganisation: async (_: unknown, id: string) => (id === quarryhill.id ? quarryhill : null)
}));

const membership = { organisationId: quarryhill.id, accountId: 'oona', isManager: false };
const oona = { accountId: 'oona', email: 'oona@example.com', isStaff: false, isAdmin: false, ownedProjectIds: [], memberProjectIds: [], organisationMemberships: [membership], supabase: {} } as unknown as McpCaller;
const origin = 'https://ybt.example';
const resolved = vi.mocked(resolveMcpCaller);
const answered = vi.mocked(answerMcpRequest);

function post(body: Record<string, unknown>): Request {
	return new Request(`${origin}/api/mcp`, { method: 'POST', body: JSON.stringify({ jsonrpc: '2.0', id: 4, ...body }) });
}

async function callerPassedOn(): Promise<McpCaller> {
	const { calls } = answered.mock;
	const [[passed]] = calls;
	return passed;
}

describe('a connector address', () => {
	beforeEach(() => {
		resolved.mockReset().mockResolvedValue(oona);
		answered.mockClear();
	});

	it('at the plain address passes the account on as it was, fixed to no company', async () => {
		await answerConnectorPost(post({ method: 'tools/call', params: {} }), new URL(origin), plainConnectorDoor);
		expect((await callerPassedOn()).fixedCompany).toBeUndefined();
	});

	it('at a company’s address passes the account on fixed to that company', async () => {
		await answerConnectorPost(post({ method: 'tools/call', params: {} }), new URL(origin), companyConnectorDoor(quarryhill.id));
		expect((await callerPassedOn()).fixedCompany).toEqual(quarryhill);
	});

	it('refuses a tool call at the address of a company the account is not on, running nothing', async () => {
		const response = await answerConnectorPost(post({ method: 'tools/call', params: {} }), new URL(origin), companyConnectorDoor(fernleaId));
		const { result } = await response.json();
		expect(result.isError).toBe(true);
		expect(result.content[0].text).toBe(companyAddressRefusal);
		expect(answered).not.toHaveBeenCalled();
	});

	it('points a client with no token at the company address’s own metadata', async () => {
		resolved.mockResolvedValue(null);
		const response = await answerConnectorPost(post({ method: 'initialize' }), new URL(origin), companyConnectorDoor(quarryhill.id));
		const metadataAddress = `${origin}/.well-known/oauth-protected-resource/api/mcp/organisations/${quarryhill.id}`;
		expect(response.status).toBe(401);
		expect(response.headers.get('WWW-Authenticate')).toBe(`Bearer resource_metadata="${metadataAddress}"`);
	});
});

describe('get_current_context through a company’s address', () => {
	it('says which company the connection is fixed to; the plain address says nothing of one', async () => {
		const fixed = { ...oona, fixedCompany: quarryhill };
		expect(await describeContext(fixed)).toContain('This connection is fixed to Quarryhill Stoneworks');
		expect(await describeContext(oona)).not.toContain('This connection is fixed to');
	});
});
