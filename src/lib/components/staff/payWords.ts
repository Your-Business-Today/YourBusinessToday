import { formatBritishDate } from '$lib/data/britishDate';
import { payFigureLabels, payFigureNames } from '$lib/data/staff/pay/payRules';
import { payStandingLabels, type PayPeriod, type PayStanding, type PayVersion } from '$lib/data/staff/pay/payPeriod';
import type { PayLine } from '$lib/data/staff/pay/payFigures';

export const payTitle = 'Pay';
export const payPeriodsPanelTitle = 'Pay periods';
export const openPeriodPanelTitle = 'Open a pay period';
export const fileFiguresPanelTitle = 'File the figures';
export const reportPanelTitle = 'Payroll report';
export const noPayPeriods = 'No pay period is open yet.';
export const noFigures = 'No figures are filed for this period yet.';
export const payIntroduction = 'Each pay period’s figures, filed from the payroll report and approved by a director. YBT files nothing with HMRC.';

const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

export const inPounds = (amount: number) => pounds.format(amount);

/** A period's days and pay day, written out. */
export function payPeriodInWords(period: PayPeriod): string {
	return `${formatBritishDate(period.firstDay)} to ${formatBritishDate(period.lastDay)}, paid ${formatBritishDate(period.payDay)}`;
}

export const payStandingInWords = (standing: PayStanding) => payStandingLabels[standing];

/** One filing's heading: its number, when it was filed, whether it is approved and why it was filed again. */
export function payVersionInWords(version: Omit<PayVersion, 'lines'>): string {
	const approval = version.approvedAt === null ? 'waiting for approval' : `approved ${formatBritishDate(version.approvedAt)}`;
	const note = version.note === '' ? '' : `: ${version.note}`;
	return `Version ${version.versionNumber}, filed ${formatBritishDate(version.filedAt)}, ${approval}${note}`;
}

/** One person's figures in one line. */
export function payLineInWords(line: PayLine): string {
	return payFigureNames.map((name) => `${payFigureLabels[name]} ${inPounds(line[name])}`).join(', ');
}
