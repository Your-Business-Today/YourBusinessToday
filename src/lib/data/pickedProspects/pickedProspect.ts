import { formatBritishDate } from '../britishDate';
import { formatPounds } from '../filedFigures';
import type { PickedGround } from './whyPicked';

/** The figures a firm was picked on, as its accounts gave them on the day it was picked. */
export type PickedFigures = { cash: number; averageEmployees: number; accountsMadeUpTo: string | null };

/** What a scheduled Claude found when it looked for the firm's email: an address and its page, or nothing yet. */
export type EmailFinding = { email: string; emailSourceUrl: string; emailSearchedAt: string | null };

/**
 * A firm YBT picked by itself, as the list shows it: the register's name and address, the ground it was picked from, the client it already is, if
 * any, whether it is waiting for an approach to be drafted, and how many of its five research findings are kept.
 */
export type PickedProspect = PickedFigures &
	EmailFinding & {
		companyNumber: string;
		name: string;
		registeredAddress: string;
		ground: PickedGround;
		pickedAt: string;
		clientId: string | null;
		isReadyToApproach: boolean;
		findingCount: number;
	};

/** Why the firm was picked, in one sentence: "£250k cash at bank and 22 staff on its accounts to 31 Mar 2026." */
export function pickedReason(figures: PickedFigures): string {
	const madeUpTo = figures.accountsMadeUpTo === null ? '' : ` to ${formatBritishDate(figures.accountsMadeUpTo)}`;
	return `${formatPounds(figures.cash)} cash at bank and ${figures.averageEmployees} staff on its accounts${madeUpTo}.`;
}

export const emailStates = { found: 'found', noneFound: 'none_found', notLookedFor: 'not_looked_for' } as const;
export type EmailState = (typeof emailStates)[keyof typeof emailStates];

export function emailStateOf(finding: EmailFinding): EmailState {
	if (finding.email !== '') return emailStates.found;
	if (finding.emailSearchedAt !== null) return emailStates.noneFound;
	return emailStates.notLookedFor;
}

/** The email line of a firm, as the list and a Claude both read it. */
export function describeEmailFinding(finding: EmailFinding): string {
	const state = emailStateOf(finding);
	if (state === emailStates.found) return `${finding.email}, from ${finding.emailSourceUrl}`;
	if (state === emailStates.notLookedFor) return 'not looked for yet';
	const lookedAt = finding.emailSourceUrl === '' ? '' : ` (looked at ${finding.emailSourceUrl})`;
	return `none found on its own pages${lookedAt}`;
}

export const emailStateLabels: Record<EmailState, string> = {
	[emailStates.found]: 'Found',
	[emailStates.noneFound]: 'None on its pages',
	[emailStates.notLookedFor]: 'Not looked for yet'
};
