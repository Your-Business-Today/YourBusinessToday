/** Where payslips are kept (migration 0364). */
export const payslipTables = {
	files: 'staff_payslip_files',
	notices: 'staff_payslip_notices'
} as const;

/** The private bucket payslip files are kept in, reached only through short signed links. */
export const payslipFilesBucket = 'staff-payslips';

export const payslipFileColumns = 'id, pay_period_id, staff_member_id, filename, byte_count, recorded_at, storage_path, expires_at';
