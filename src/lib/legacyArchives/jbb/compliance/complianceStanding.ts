import type { BadgeTone } from '$lib/components/site/badgeTones';

/** Where a company's documents stood, in the portal's four readings. */
export type ComplianceStatus = 'expired' | 'expiringSoon' | 'current' | 'missing';

const dayLength = 24 * 60 * 60 * 1000;
const expiringWithinDays = 30;

const labels: Record<ComplianceStatus, string> = {
	expired: 'Expired',
	expiringSoon: 'Expiring soon',
	current: 'Current',
	missing: 'Missing'
};

const tones: Record<ComplianceStatus, BadgeTone> = {
	expired: 'negative',
	expiringSoon: 'warning',
	current: 'positive',
	missing: 'neutral'
};

const readingOrder: ComplianceStatus[] = ['expired', 'expiringSoon', 'current', 'missing'];

/** A document's status on the day the export was built: no expiry is current, past it expired, within 30 days expiring soon. */
export function statusOn(expiresOn: string, asAtDay: string): ComplianceStatus {
	if (expiresOn === '') return 'current';
	const daysToExpiry = (Date.parse(expiresOn) - Date.parse(asAtDay)) / dayLength;
	if (daysToExpiry < 0) return 'expired';
	if (daysToExpiry < expiringWithinDays) return 'expiringSoon';
	return 'current';
}

/** The status as the register's pill wrote it. */
export function statusLabelOf(status: ComplianceStatus): string {
	return labels[status];
}

/** The pill's tone for a status. */
export function statusToneOf(status: ComplianceStatus): BadgeTone {
	return tones[status];
}

/** A status's place in the portal's reading order: expired, expiring soon, current, missing. */
export function readingRankOf(status: ComplianceStatus): number {
	return readingOrder.indexOf(status);
}

/** Whether a status asks for a renewal: expired, or due within 30 days. */
export function isLapsing(status: ComplianceStatus): boolean {
	return status === 'expired' || status === 'expiringSoon';
}
