const PostgresErrorCode = {
	UndefinedTable: '42P01',
	UndefinedColumn: '42703',
	UndefinedFunction: '42883'
} as const;

const PostgrestErrorCode = {
	RelationshipNotInSchema: 'PGRST200',
	FunctionNotInSchema: 'PGRST202',
	ColumnNotInSchema: 'PGRST204',
	TableNotInSchema: 'PGRST205'
} as const;

const notYetMigratedCodes: ReadonlySet<string> = new Set([
	...Object.values(PostgresErrorCode),
	...Object.values(PostgrestErrorCode)
]);

/** Whether a database failure means the table, column, relationship or function the code reads does not exist. */
export function isSchemaNotYetMigrated(failure: unknown): boolean {
	if (typeof failure !== 'object' || failure === null) return false;
	const code = String((failure as { code?: unknown }).code ?? '');
	return notYetMigratedCodes.has(code);
}

function messageOf(failure: unknown): string {
	const message = (failure as { message?: unknown }).message;
	return typeof message === 'string' && message !== '' ? message : JSON.stringify(failure);
}

/**
 * Whether a read failed because its merged migration has not run yet, counting each such failure
 * into the site's error log under the reader's name. Only the readers every request runs, and the
 * doors that tell the caller a migration is missing, may ask this (migrationWaitPlaces.test.ts):
 * everywhere else the failure is thrown, so a misspelt column is never read as an empty answer. The error log is
 * loaded on a wait alone, so the readers every request runs do not carry the service client's settings with them.
 */
export async function isWaitingOnMigration(failure: unknown, reader: string): Promise<boolean> {
	if (!isSchemaNotYetMigrated(failure)) return false;
	const { recordOwnError } = await import('$lib/server/projectErrors/ownErrorLog');
	await recordOwnError(`Waiting on a migration: ${messageOf(failure)}`, reader);
	return true;
}
