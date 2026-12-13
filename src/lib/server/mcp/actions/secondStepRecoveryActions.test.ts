import { beforeEach, describe, expect, it, vi } from 'vitest';
import { secondStepRecoveryActions } from './secondStepRecoveryActions';
import type { McpCaller } from '../resolveMcpCaller';

const administrator = { accountId: 'a-1', email: 'james@example.com', isAdmin: true, isStaff: true, supabase: {} } as unknown as McpCaller;
const recoveryId = 'c0de0000-0000-4000-8000-000000000001';

const { wayBackInConfirmed } = vi.hoisted(() => ({ wayBackInConfirmed: vi.fn(async () => 'removed') }));

vi.mock('$lib/server/secondStepRecoveries/confirmWayBackIn', () => ({ confirmWayBackIn: wayBackInConfirmed }));

const [confirmAction] = secondStepRecoveryActions;

describe('confirming a way back in through the connector', () => {
	beforeEach(() => vi.clearAllMocks());

	it('is an administrator\'s write, as the admin page\'s press is', () => {
		expect(confirmAction).toMatchObject({ name: 'confirm_second_step_recovery', audience: 'admin', isWrite: true });
	});

	it('confirms the way back in in the administrator\'s name', async () => {
		expect(await confirmAction.run(administrator, { recoveryId })).toBe('removed');
		expect(wayBackInConfirmed).toHaveBeenCalledWith({ accountId: 'a-1', email: 'james@example.com' }, recoveryId);
	});

	it('refuses something that is not an id before doing anything', async () => {
		expect(await confirmAction.run(administrator, { recoveryId: 'sam' })).toContain('must be an id');
		expect(wayBackInConfirmed).not.toHaveBeenCalled();
	});
});
