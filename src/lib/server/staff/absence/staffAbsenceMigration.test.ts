import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { absenceKinds, absenceLimits } from '$lib/data/staff/absence/absenceRules';
import { absenceTables } from './absenceStorage';
import { organisationExportTables } from '$lib/server/organisationExport/organisationExportTables';

const migration = readFileSync('migrations/0361_staff_absence.sql', 'utf8');
const quotedList = (values: readonly string[]) => values.map((value) => `'${value}'`).join(', ');

describe('migration 0361, absence on the staff register', () => {
	it('holds the limits the service and the form check', () => {
		expect(migration).toContain(`kind in (${quotedList(absenceKinds)})`);
		expect(migration).toContain(`char_length(reason) between 1 and ${absenceLimits.reason}`);
	});

	it('keeps no medical reason, lets the app read and never write, and drops nothing', () => {
		expect(migration).not.toMatch(/\b(diagnosis|medical_reason|symptom)/);
		expect(migration).not.toMatch(/for (insert|update|delete|all)\b/);
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
	});

	it('is carried in the organisation export', () => {
		const exported = organisationExportTables.map((table) => table.tableName);
		for (const tableName of Object.values(absenceTables)) expect(exported).toContain(tableName);
	});
});
