import type { PayLine } from './payFigures';

/** One pay period of an organisation. */
export type PayPeriod = { id: string; firstDay: string; lastDay: string; payDay: string };

/** One filing of a period's figures, with each person's line and the approval, if any. */
export type PayVersion = {
	id: string;
	versionNumber: number;
	note: string;
	filedAt: string;
	lines: PayLine[];
	approvedAt: string | null;
};

/** The payroll report a period's figures came from. */
export type PayReport = { id: string; filename: string; byteCount: number; recordedAt: string };

/** Where a period stands: no figures yet, figures waiting for approval, or approved. */
export type PayStanding = 'awaiting_figures' | 'awaiting_approval' | 'approved';

export const payStandingLabels: Record<PayStanding, string> = {
	awaiting_figures: 'Waiting for figures',
	awaiting_approval: 'Waiting for approval',
	approved: 'Approved'
};

/** A period with every filing, newest first, and its reports. */
export type PayPeriodRecord = PayPeriod & { versions: PayVersion[]; reports: PayReport[] };

/** Where the period stands, read from its latest filing. */
export function payStandingOf(versions: { approvedAt: string | null }[]): PayStanding {
	const [latest] = versions;
	if (latest === undefined) return 'awaiting_figures';
	return latest.approvedAt === null ? 'awaiting_approval' : 'approved';
}
