import { beforeEach, describe, expect, it, vi } from 'vitest';
import { readSavingsOfClient } from './readSavingsOfClient';
import { savingsScreenOf } from '$lib/data/savings/savingsScreen';

const acmeId = '11111111-1111-4111-8111-111111111111';
const typedAnswers = { bookingHours: 6, quotingHours: 4, busiestRoleBand: '£25,000 to £35,000', jobManagementSpend: 120 };

const { replies } = vi.hoisted(() => ({ replies: { invitations: [] as unknown[], readFor: [] as string[] } }));

vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));
vi.mock('$lib/server/preOnboarding/getPreOnboardingForClient', () => ({
	getPreOnboardingForClient: async (_service: unknown, clientId: string) => {
		replies.readFor.push(clientId);
		return replies.invitations;
	}
}));

describe("the savings in a business's own login", () => {
	beforeEach(() => {
		replies.invitations = [];
		replies.readFor = [];
	});

	it('are the meeting screen figures, worked out from the same answers', async () => {
		replies.invitations = [{ answeredAt: '2026-12-01T09:00:00Z', answers: typedAnswers }];
		expect(await readSavingsOfClient(acmeId)).toEqual(savingsScreenOf(typedAnswers));
		expect(replies.readFor).toEqual([acmeId]);
	});

	it('come from the latest reply that was answered, passing one still waiting', async () => {
		const waiting = { answeredAt: null, answers: {} };
		const answered = { answeredAt: '2026-11-20T09:00:00Z', answers: typedAnswers };
		replies.invitations = [waiting, answered];
		expect(await readSavingsOfClient(acmeId)).toEqual(savingsScreenOf(typedAnswers));
	});

	it('are not shown until the business has answered', async () => {
		expect(await readSavingsOfClient(acmeId)).toBeNull();
		replies.invitations = [{ answeredAt: null, answers: {} }];
		expect(await readSavingsOfClient(acmeId)).toBeNull();
	});
});
