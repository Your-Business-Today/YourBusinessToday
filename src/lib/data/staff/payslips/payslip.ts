import type { PayLine } from '../pay/payFigures';
import type { PayPeriod } from '../pay/payPeriod';

/** The payslip PDF the payroll software made, kept beside the figures. */
export type PayslipFile = { id: string; filename: string; byteCount: number; recordedAt: string };

/** One person's payslip for one period: their line of the period's approved filing, its file and when they were told. */
export type Payslip = {
	period: PayPeriod;
	payPeriodId: string;
	net: number;
	versionId: string;
	approvedAt: string;
	line: PayLine;
	file: PayslipFile | null;
	toldAt: string | null;
};

/** A filing as the payslips read it: whose period it is, and its approval, if any. */
export type PayslipFiling = { id: string; payPeriodId: string; approvedAt: string | null };

/** The filing each period's payslips come from: the newest approved one, newest filings first. */
export function approvedFilingsByPeriod(filings: PayslipFiling[]): Map<string, PayslipFiling & { approvedAt: string }> {
	const approved = new Map<string, PayslipFiling & { approvedAt: string }>();
	for (const filing of filings) {
		const { approvedAt, payPeriodId } = filing;
		const isFirstApproved = approvedAt !== null && !approved.has(payPeriodId);
		if (isFirstApproved) approved.set(payPeriodId, { ...filing, approvedAt });
	}
	return approved;
}
