import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { payLimits } from '$lib/data/staff/pay/payRules';
import { payTables } from './payStorage';
import { organisationExportTables } from '$lib/server/organisationExport/organisationExportTables';

const migration = readFileSync('migrations/0362_staff_pay_figures.sql', 'utf8');

describe('migration 0362, staff pay figures', () => {
	it('holds the limits the service and the form check', () => {
		expect(migration).toContain(`gross between 0 and ${payLimits.largestAmount}`);
		expect(migration).toContain(`char_length(note) <= ${payLimits.note}`);
		expect(migration).toContain('check (net = gross - paye - employee_ni - employee_pension - student_loan - other_deductions)');
		expect(migration).toContain(`${payLimits.largestReportBytes}`);
	});

	it('lets directors alone read pay, lets the app write nothing, and drops nothing', () => {
		expect(migration).toContain("public.can_use_organisation_module(organisation, 'staff') and public.is_sitting_director(organisation)");
		expect(migration).not.toMatch(/for (insert|update|delete|all)\b/);
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
	});

	it('is carried in the organisation export', () => {
		const exported = organisationExportTables.map((table) => table.tableName);
		for (const tableName of Object.values(payTables)) expect(exported).toContain(tableName);
	});
});
