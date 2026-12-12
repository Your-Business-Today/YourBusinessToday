import { payLineInWords, payPeriodInWords, payStandingInWords, payVersionInWords } from '$lib/components/staff/payWords';
import type { PayPeriodRecord } from '$lib/data/staff/pay/payPeriod';
import type { PayPeriodListed } from '$lib/server/staff/pay/readPayPeriods';
import type { StaffMember } from '$lib/data/staff/staffDetails';

/** Every pay period, latest first, with where each stands. */
export function describePayPeriods(periods: PayPeriodListed[]): string {
	if (periods.length === 0) return 'No pay period is open yet. Open one with open_pay_period.';
	const lines = periods.map((period) => `- ${payPeriodInWords(period)}: ${payStandingInWords(period.standing)} (id: ${period.id})`);
	return ['Pay periods, latest first:', ...lines].join('\n');
}

function nameOf(register: StaffMember[], staffMemberId: string): string {
	return register.find((member) => member.id === staffMemberId)?.fullName ?? staffMemberId;
}

/** One period: every filing, newest first, with each person's figures, and its payroll reports. */
export function describePayPeriod(period: PayPeriodRecord, register: StaffMember[]): string {
	const versions = period.versions.flatMap((version) => [
		`${payVersionInWords(version)} (versionId: ${version.id})`,
		...version.lines.map((line) => `- ${nameOf(register, line.staffMemberId)}: ${payLineInWords(line)}`)
	]);
	const reports = period.reports.map((report) => `- ${report.filename} (reportId: ${report.id})`);
	return [
		`Pay period ${payPeriodInWords(period)}.`,
		...(versions.length === 0 ? ['No figures filed yet.'] : versions),
		'Payroll reports:',
		...(reports.length === 0 ? ['- none'] : reports)
	].join('\n');
}
