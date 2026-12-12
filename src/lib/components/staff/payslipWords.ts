import { formatBritishDate } from '$lib/data/britishDate';
import type { Payslip } from '$lib/data/staff/payslips/payslip';

export const payslipsTitle = 'Payslips';
export const payslipsPanelTitle = 'Payslips, latest first';
export const noPayslips = 'No payslip is ready yet. A payslip appears here once a director approves the period’s pay figures.';
export const taxFormsTitle = 'P60s and P45s';
export const noTaxForms = 'No P60 or P45 is kept on this record yet.';
export const payslipFileTitle = 'Payslip PDF';
export const noPayslipFile = 'No payslip PDF from the payroll software is kept for this payslip.';
export const tellPanelTitle = 'Tell people their payslips are ready';
export const tellIntroduction =
	'Emails each person paid in the approved figures, who has a login and has not been told yet. The figures stay on the site.';
export const notApprovedToTell = 'Approve the figures first: nobody is told before then.';

/** When the person was told their payslip was ready, or that they have not been. */
export function toldInWords(payslip: Payslip): string {
	return payslip.toldAt === null ? 'Not told yet' : `Told ${formatBritishDate(payslip.toldAt)}`;
}

/** The payslip's heading, from its approval. */
export function approvalInWords(payslip: Payslip): string {
	return `Approved ${formatBritishDate(payslip.approvedAt)}`;
}
