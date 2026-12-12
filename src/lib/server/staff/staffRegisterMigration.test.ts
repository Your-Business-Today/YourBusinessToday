import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { organisationModules } from '$lib/data/organisationModules';
import { engagementChoices, staffDocumentKinds, staffLimits } from '$lib/data/staff/staffRules';

const migration = readFileSync('migrations/0353_staff_register.sql', 'utf8');
const quotedList = (values: readonly string[]) => values.map((value) => `'${value}'`).join(', ');

describe('migration 0353, the staff register', () => {
	it('lets every module be switched on, staff among them', () => {
		expect(migration).toContain(`check (module in (${quotedList(organisationModules)}))`);
	});

	it('holds the same choices and lengths as the rules the site checks', () => {
		expect(migration).toContain(`engagement in (${quotedList(engagementChoices)})`);
		expect(migration).toContain(`kind in (${quotedList(staffDocumentKinds)})`);
		expect(migration).toContain(`char_length(full_name) between 1 and ${staffLimits.fullName}`);
		expect(migration).toContain(`char_length(emergency_contact_phone) <= ${staffLimits.emergencyContactPhone}`);
		expect(migration).toContain(`working_days_per_week between ${staffLimits.fewestWorkingDays} and ${staffLimits.mostWorkingDays}`);
	});

	it('lets the right people read and the app write nothing to the register', () => {
		expect(migration.match(/for select using \(public\.can_read_staff_member/g)).toHaveLength(3);
		const registerPart = migration.slice(0, migration.indexOf('insert into storage.buckets'));
		expect(registerPart).not.toMatch(/for (insert|update|delete|all)\b/);
	});

	it('only adds: it drops no table or column, deletes no row and gives up on a lock in seconds', () => {
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
		expect(migration).not.toMatch(/\bdelete from\b|\bupdate public\./);
		expect(migration).toContain("set local lock_timeout = '5s';");
	});
});
