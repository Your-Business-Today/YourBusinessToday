import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { payslipLimits } from '$lib/data/staff/payslips/payslipRules';
import { payslipFilesBucket, payslipTables } from './payslipStorage';
import { organisationExportTables } from '$lib/server/organisationExport/organisationExportTables';

const migration = readFileSync('migrations/0364_staff_payslips.sql', 'utf8');

describe('migration 0364, staff payslips', () => {
	it('holds the limits the service and the form check', () => {
		expect(migration).toContain(`char_length(filename) between 1 and ${payslipLimits.filename}`);
		expect(migration).toContain(`'${payslipFilesBucket}', false, ${payslipLimits.largestFileBytes}`);
	});

	it('lets the person and directors alone read a payslip, lets the app write nothing, and drops nothing', () => {
		expect(migration).toContain('staff_members.account_id = auth.uid() or public.is_sitting_director(staff_members.organisation_id)');
		expect(migration).not.toContain('is_line_manager_of_staff_member');
		expect(migration).not.toMatch(/for (insert|update|delete|all)\b/);
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
	});

	it('is carried in the organisation export', () => {
		const exported = organisationExportTables.map((table) => table.tableName);
		for (const tableName of Object.values(payslipTables)) expect(exported).toContain(tableName);
	});
});
