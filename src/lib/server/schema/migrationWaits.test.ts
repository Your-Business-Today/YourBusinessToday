import { beforeEach, describe, expect, it, vi } from 'vitest';

const recordOwnError = vi.fn(async () => {});
vi.mock('$lib/server/projectErrors/ownErrorLog', () => ({ recordOwnError }));

const { isSchemaNotYetMigrated, isWaitingOnMigration } = await import('./migrationWaits');

const notYetMigratedCodes = ['42P01', '42703', '42883', 'PGRST200', 'PGRST202', 'PGRST204', 'PGRST205'];
const missingColumn = { code: '42703', message: 'column organisations.colour does not exist' };

describe('isSchemaNotYetMigrated', () => {
	it.each(notYetMigratedCodes)('recognises a missing table, column, relationship or function (%s)', (code) => {
		expect(isSchemaNotYetMigrated({ code })).toBe(true);
	});

	it('leaves every other failure to be thrown', () => {
		expect(isSchemaNotYetMigrated({ code: '23505' })).toBe(false);
		expect(isSchemaNotYetMigrated(new Error('network'))).toBe(false);
		expect(isSchemaNotYetMigrated(null)).toBe(false);
	});
});

describe('isWaitingOnMigration', () => {
	beforeEach(() => recordOwnError.mockClear());

	it('counts each wait into the error log under the reader that waited', async () => {
		expect(await isWaitingOnMigration(missingColumn, 'switched-on modules')).toBe(true);
		expect(recordOwnError).toHaveBeenCalledWith('Waiting on a migration: column organisations.colour does not exist', 'switched-on modules');
	});

	it('records nothing for a failure that is not a missing migration', async () => {
		expect(await isWaitingOnMigration({ code: '23505' }, 'switched-on modules')).toBe(false);
		expect(recordOwnError).not.toHaveBeenCalled();
	});
});
