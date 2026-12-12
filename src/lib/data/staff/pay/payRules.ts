/** The limits of staff pay (migration 0362), stated once for the service, the form and the columns. */
export const payLimits = {
	largestAmount: 9999999999.99,
	penceInAPound: 100,
	note: 500,
	filename: 255,
	largestReportBytes: 26214400,
	mostLinesInAFiling: 500
} as const;

/** Every figure of one person's pay, in the order a payslip reads. */
export const payFigureNames = [
	'gross',
	'paye',
	'employeeNi',
	'employeePension',
	'studentLoan',
	'otherDeductions',
	'net',
	'employerNi',
	'employerPension'
] as const;

export type PayFigureName = (typeof payFigureNames)[number];

/** What the person was paid, from gross to net. */
export const paidFigures: readonly PayFigureName[] = ['gross', 'paye', 'employeeNi', 'employeePension', 'studentLoan', 'otherDeductions', 'net'];

/** What the company paid on top. */
export const employerFigures: readonly PayFigureName[] = ['employerNi', 'employerPension'];

/** The figures taken from gross to reach net. */
export const employeeDeductions = ['paye', 'employeeNi', 'employeePension', 'studentLoan', 'otherDeductions'] as const;

/** The figures that may fall below nothing: a tax refund, and the net it leaves. */
export const figuresThatMayBeNegative: readonly PayFigureName[] = ['paye', 'net'];

export const payFigureLabels: Record<PayFigureName, string> = {
	gross: 'Gross',
	paye: 'PAYE',
	employeeNi: 'Employee NI',
	employeePension: 'Employee pension',
	studentLoan: 'Student loan',
	otherDeductions: 'Other deductions',
	net: 'Net',
	employerNi: 'Employer NI',
	employerPension: 'Employer pension'
};

export const payReportTypes = [
	'application/pdf',
	'text/csv',
	'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	'text/plain'
] as const;
