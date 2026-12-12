/** The lengths and choices of payslip files (migration 0364), stated once for the service and the form. */
export const payslipLimits = {
	filename: 255,
	largestFileBytes: 10485760
} as const;

export const payslipFileTypes = ['application/pdf'] as const;
