import { beforeEach, describe, expect, it, vi } from 'vitest';

const staffSet = vi.fn();
const restrictionSet = vi.fn();
const standingFound = vi.fn();

vi.mock('$lib/server/admin/requireAdmin', () => ({ requireAdmin: vi.fn() }));
vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => 'service' }));
vi.mock('$lib/server/admin/findAccountStanding', () => ({ findAccountStanding: standingFound }));
vi.mock('$lib/server/admin/setAccountStanding', () => ({ setStaffAccessFor: staffSet, setAccountRestrictionFor: restrictionSet }));

const { accountStandingActions } = await import('../../../routes/admin/accountStandingActions');

type StandingAction = (event: unknown) => Promise<unknown>;

function pressed(action: string, fields: Record<string, string>): Promise<unknown> {
	const request = new Request('https://portal.test/admin', { method: 'POST', body: new URLSearchParams(fields) });
	const run = accountStandingActions[action] as StandingAction;
	return run({ locals: {}, request });
}

describe('the admin page changing an account’s standing', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		standingFound.mockResolvedValue({ id: 'account-1', email: 'sam@example.com' });
	});

	it('makes the account staff through the same command the connector runs', async () => {
		const outcome = await pressed('setStaff', { targetEmail: 'sam@example.com', shouldBeStaff: 'true' });
		expect(staffSet).toHaveBeenCalledWith('service', 'account-1', true);
		expect(outcome).toEqual({ message: 'sam@example.com is now staff.' });
	});

	it('restricts the account through the same command the connector runs', async () => {
		const outcome = await pressed('setRestriction', { targetEmail: 'sam@example.com', shouldRestrict: 'true' });
		expect(restrictionSet).toHaveBeenCalledWith('service', 'account-1', true);
		expect(outcome).toEqual({ message: 'sam@example.com is now restricted.' });
	});

	it('changes nothing when nobody has the email address', async () => {
		standingFound.mockResolvedValue(null);
		await pressed('setStaff', { targetEmail: 'nobody@example.com', shouldBeStaff: 'true' });
		expect(staffSet).not.toHaveBeenCalled();
	});
});
