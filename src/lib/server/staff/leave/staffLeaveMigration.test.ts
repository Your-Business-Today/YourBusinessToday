import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { dayParts, leaveDecisions, leaveLimits } from '$lib/data/staff/leave/leaveRules';
import { leaveTables } from './leaveStorage';
import { organisationExportTables } from '$lib/server/organisationExport/organisationExportTables';

const migration = readFileSync('migrations/0357_staff_leave.sql', 'utf8');
const quotedList = (values: readonly string[]) => values.map((value) => `'${value}'`).join(', ');

describe('migration 0357, holiday on the staff register', () => {
	it('holds the limits the service and the form check', () => {
		expect(migration).toContain(`day_part in (${quotedList(dayParts)})`);
		expect(migration).toContain(`decision in (${quotedList(leaveDecisions)})`);
		expect(migration).toContain(`char_length(reason) between 1 and ${leaveLimits.reason}`);
		expect(migration).toContain(`char_length(note) <= ${leaveLimits.note}`);
		expect(migration).toContain(`full_time_allowance_days between 0 and ${leaveLimits.mostAllowanceDays}`);
		expect(migration).toContain(`leave_year_start_day between 1 and ${leaveLimits.lastStartDayOfMonth}`);
	});

	it('lets the app read and never write, and drops nothing', () => {
		expect(migration).not.toMatch(/for (insert|update|delete|all)\b/);
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
	});

	it('is carried in the organisation export', () => {
		const exported = organisationExportTables.map((table) => table.tableName);
		for (const tableName of Object.values(leaveTables)) expect(exported).toContain(tableName);
	});
});
