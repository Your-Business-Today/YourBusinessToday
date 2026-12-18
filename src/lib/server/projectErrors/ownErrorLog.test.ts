import { beforeEach, describe, expect, it, vi } from 'vitest';

const recordProjectError = vi.fn(async () => 'error-line');
vi.mock('$env/dynamic/private', () => ({ env: { VERCEL_GIT_COMMIT_SHA: 'abc1234' } }));
vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));
vi.mock('./keptProjectErrors', () => ({ recordProjectError }));

const { recordOwnError, yourBusinessTodayProjectId } = await import('./ownErrorLog');

describe('recordOwnError', () => {
	beforeEach(() => recordProjectError.mockClear());

	it("counts the failure into Your Business Today's own error log with the release it happened on", async () => {
		await recordOwnError('Waiting on a migration: relation "public.x" does not exist', 'switched-on modules');
		expect(recordProjectError).toHaveBeenCalledWith({}, yourBusinessTodayProjectId, expect.objectContaining({
			whatFailed: 'Waiting on a migration: relation "public.x" does not exist',
			whereFailed: 'switched-on modules',
			release: 'abc1234'
		}));
	});

	it('swallows a failure to record, so the request goes on', async () => {
		recordProjectError.mockRejectedValueOnce(new Error('database down'));
		await expect(recordOwnError('anything', 'somewhere')).resolves.toBeUndefined();
	});
});
