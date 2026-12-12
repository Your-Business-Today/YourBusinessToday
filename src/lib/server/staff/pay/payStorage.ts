/** Where staff pay is kept (migration 0362). */
export const payTables = {
	periods: 'staff_pay_periods',
	versions: 'staff_pay_figure_versions',
	lines: 'staff_pay_lines',
	approvals: 'staff_pay_approvals',
	reports: 'staff_pay_reports'
} as const;

/** The private bucket payroll reports are kept in, reached only through short signed links. */
export const payReportsBucket = 'staff-pay-reports';

export const periodColumns = 'id, first_day, last_day, pay_day';

export const versionColumns = 'id, pay_period_id, version_number, note, filed_at';

export const lineColumns =
	'version_id, staff_member_id, gross, paye, employee_ni, employer_ni, employee_pension, employer_pension, student_loan, other_deductions, net';

export const reportColumns = 'id, pay_period_id, filename, byte_count, recorded_at, storage_path, expires_at';
