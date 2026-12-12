import { renewalStandings, type RenewalStanding } from '$lib/data/renewalsRegister/renewalStanding';
import type { BadgeTone } from '$lib/components/site/badgeTones';

export const renewalStandingLabels: Record<RenewalStanding, string> = {
	[renewalStandings.current]: 'Current',
	[renewalStandings.expiring]: 'Expiring',
	[renewalStandings.expired]: 'Expired',
	[renewalStandings.renewed]: 'Renewed',
	[renewalStandings.cleared]: 'Cleared'
};

export const renewalStandingTones: Record<RenewalStanding, BadgeTone> = {
	[renewalStandings.current]: 'positive',
	[renewalStandings.expiring]: 'warning',
	[renewalStandings.expired]: 'negative',
	[renewalStandings.renewed]: 'neutral',
	[renewalStandings.cleared]: 'notStarted'
};

/** Whether a row can still be renewed: neither renewed already nor cleared. */
export function isRenewable(standing: RenewalStanding): boolean {
	return standing !== renewalStandings.renewed && standing !== renewalStandings.cleared;
}
