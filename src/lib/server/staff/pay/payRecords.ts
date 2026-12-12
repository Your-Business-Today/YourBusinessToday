import type { PayLine } from '$lib/data/staff/pay/payFigures';
import type { PayPeriod, PayReport } from '$lib/data/staff/pay/payPeriod';

type Row = Record<string, unknown>;

/** Each figure's column. */
export const figureColumns = {
	gross: 'gross',
	paye: 'paye',
	employeeNi: 'employee_ni',
	employeePension: 'employee_pension',
	studentLoan: 'student_loan',
	otherDeductions: 'other_deductions',
	net: 'net',
	employerNi: 'employer_ni',
	employerPension: 'employer_pension'
} as const satisfies Record<Exclude<keyof PayLine, 'staffMemberId'>, string>;

const figureEntries = Object.entries(figureColumns);

export function parsePayPeriod(row: Row): PayPeriod {
	return { id: String(row.id), firstDay: String(row.first_day), lastDay: String(row.last_day), payDay: String(row.pay_day) };
}

export function parsePayLine(row: Row): PayLine {
	const figures = Object.fromEntries(figureEntries.map(([name, column]) => [name, Number(row[column])]));
	return { staffMemberId: String(row.staff_member_id), ...figures } as PayLine;
}

export function payLineRow(versionId: string, line: PayLine): Row {
	const figures = Object.fromEntries(figureEntries.map(([name, column]) => [column, line[name as keyof typeof figureColumns]]));
	return { version_id: versionId, staff_member_id: line.staffMemberId, ...figures };
}

export function parsePayReport(row: Row): PayReport {
	return { id: String(row.id), filename: String(row.filename), byteCount: Number(row.byte_count ?? 0), recordedAt: String(row.recorded_at) };
}
