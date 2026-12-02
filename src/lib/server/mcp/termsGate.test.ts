import { beforeEach, describe, expect, it, vi } from 'vitest';
import { currentTermsVersion } from '$lib/data/termsVersion';
import { hasAcceptedTerms } from '$lib/server/termsAcceptance/termsAcceptances';
import { refusalUntilTermsAccepted } from './termsGate';
import type { McpCaller } from './resolveMcpCaller';

vi.mock('$lib/server/termsAcceptance/termsAcceptances', () => ({ hasAcceptedTerms: vi.fn() }));

const acceptance = vi.mocked(hasAcceptedTerms);
const origin = 'https://portal.example';
const caller = { accountId: 'account-1', email: 'client@example.com', supabase: {} } as unknown as McpCaller;
const toolCall = { id: 7, method: 'tools/call', params: { name: 'run_read_action' } };

type Refused = { id: number; result: { isError: boolean; content: { text: string }[] } };

describe('the connector’s terms gate', () => {
	beforeEach(() => acceptance.mockReset());

	it('refuses a tool call for an account that has not accepted the terms in force, pointing at the acceptance page', async () => {
		acceptance.mockResolvedValue(false);
		const refusal = (await refusalUntilTermsAccepted(caller, toolCall, origin)) as Refused;
		const { result } = refusal;
		const [{ text }] = result.content;
		expect(refusal.id).toBe(toolCall.id);
		expect(result.isError).toBe(true);
		expect(text).toContain(`${origin}/terms/accept`);
		expect(text).toContain('client@example.com');
	});

	it('reads the acceptance of the version in force for the calling account', async () => {
		acceptance.mockResolvedValue(true);
		await refusalUntilTermsAccepted(caller, toolCall, origin);
		const expected = { accountId: caller.accountId, termsVersion: currentTermsVersion };
		expect(acceptance).toHaveBeenCalledWith(caller.supabase, expected);
	});

	it('lets a tool call through once the terms are accepted', async () => {
		acceptance.mockResolvedValue(true);
		expect(await refusalUntilTermsAccepted(caller, toolCall, origin)).toBeNull();
	});

	it('leaves connecting and listing the tools open, so the caller can be told why', async () => {
		for (const method of ['initialize', 'tools/list', 'prompts/get', 'resources/read']) {
			const request = { id: 1, method, params: {} };
			expect(await refusalUntilTermsAccepted(caller, request, origin), method).toBeNull();
		}
		expect(acceptance).not.toHaveBeenCalled();
	});
});
