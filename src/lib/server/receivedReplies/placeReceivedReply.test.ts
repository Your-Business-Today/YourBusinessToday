import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

const finding = vi.hoisted(() => ({ findRepliedApproach: vi.fn() }));
vi.mock('$lib/server/preOnboarding/findRepliedApproach', async (original) => ({
	...(await original<object>()),
	...finding
}));

const { placingOf } = await import('./placeReceivedReply');
const { replyRefusals } = await import('$lib/server/preOnboarding/findRepliedApproach');

const reply: ReceivedReply = {
	resendEmailId: 'e-1',
	fromEmail: 'sam@firm.co.uk',
	toEmails: [],
	subject: 'Re: Your quotes',
	textBody: 'Yes',
	htmlBody: '',
	headers: {}
};
const supabase = {} as SupabaseClient;

describe('where a received reply belongs', () => {
	beforeEach(() => vi.clearAllMocks());

	it('is on the approach it answers, found from the sender', async () => {
		finding.findRepliedApproach.mockResolvedValue({
			id: 'approach-1',
			companyNumber: '01234567'
		});
		expect(await placingOf(supabase, reply)).toEqual({
			approachId: 'approach-1',
			companyNumber: '01234567'
		});
		expect(finding.findRepliedApproach).toHaveBeenCalledWith(supabase, {
			fromEmail: reply.fromEmail,
			companyNumber: null
		});
	});

	it('is held, unmatched, when a machine sent it', async () => {
		expect(
			await placingOf(supabase, {
				...reply,
				headers: { 'Auto-Submitted': 'auto-replied' }
			})
		).toEqual({ heldBecause: 'automatic' });
		expect(finding.findRepliedApproach).not.toHaveBeenCalled();
	});

	it.each([
		[replyRefusals.noApproach, 'no_approach'],
		[replyRefusals.severalFirms, 'several_firms']
	])('is held when the matching says "%s"', async (refusal, reason) => {
		finding.findRepliedApproach.mockResolvedValue(refusal);
		expect(await placingOf(supabase, reply)).toEqual({ heldBecause: reason });
	});
});
