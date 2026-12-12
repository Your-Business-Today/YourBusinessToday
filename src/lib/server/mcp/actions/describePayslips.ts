import { inPounds, payLineInWords, payPeriodInWords } from '$lib/components/staff/payWords';
import { formatBritishDate } from '$lib/data/britishDate';
import { staffDocumentKindLabels } from '$lib/data/staff/staffRules';
import type { PersonPayslips } from '$lib/server/staff/payslips/readPersonPayslips';
import type { Payslip } from '$lib/data/staff/payslips/payslip';

function payslipHeading(payslip: Payslip): string {
	return `${payPeriodInWords(payslip.period)}: net ${inPounds(payslip.net)} (payPeriodId: ${payslip.payPeriodId})`;
}

/** A person's payslips, latest first, and their P60s and P45s. */
export function describePersonPayslips(person: PersonPayslips): string {
	const { member, payslips, taxForms } = person;
	const slips = payslips.map((payslip) => `- ${payslipHeading(payslip)}`);
	const forms = taxForms.map((form) => `- ${staffDocumentKindLabels[form.kind]}: ${form.title} (documentId: ${form.id})`);
	return [
		`Payslips of ${member.fullName}, latest first (staffMemberId: ${member.id}):`,
		...(slips.length === 0 ? ['- none approved yet'] : slips),
		'P60s and P45s, read with read_staff_document:',
		...(forms.length === 0 ? ['- none kept'] : forms)
	].join('\n');
}

/** One payslip: the figures of the approved filing, and whether its PDF is kept. */
export function describePayslip(fullName: string, payslip: Payslip): string {
	const { file } = payslip;
	const fileLine = file === null ? 'No payslip PDF is kept.' : `The payslip PDF ${file.filename} is kept: read it with read_payslip_file.`;
	return [
		`Payslip of ${fullName} for ${payPeriodInWords(payslip.period)}, approved ${formatBritishDate(payslip.approvedAt)}.`,
		payLineInWords(payslip.line),
		fileLine
	].join('\n');
}
