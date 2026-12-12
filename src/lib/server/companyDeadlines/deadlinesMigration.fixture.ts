import { expect } from 'vitest';

const readByTheModuleRule = "for select using (public.can_use_organisation_module(organisation_id, 'deadlines'))";
const givesUpOnALock = "set local lock_timeout = '5s';";

/** A Deadlines table is read by the organisation's people under the module rule, and the app writes nothing to it. */
export function expectDeadlinesModuleReadOnly(migration: string): void {
	expect(migration).toContain(readByTheModuleRule);
	expect(migration).not.toMatch(/for (insert|update|all)\b/);
}

/** The migration drops no table or column, updates no row and gives up on a lock in seconds. */
export function expectMigrationOnlyAdds(migration: string): void {
	expect(migration).not.toMatch(/\bdrop (table|column)\b/);
	expect(migration).not.toMatch(/\bdelete from\b|\bupdate public\./);
	expect(migration).toContain(givesUpOnALock);
}
