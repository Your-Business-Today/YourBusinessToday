import { approvedStage } from '$lib/data/prospectApproval';
import { formatBritishDate } from '$lib/data/britishDate';
import { describeWebsiteReasons, websiteRecheckDays, type WebsiteReason } from './websiteReasons';
import type { ClientStage } from '$lib/data/clientLifecycle';

/** One check of a client's website: its score out of 100, whether it is weak, and why. */
export type WebsiteCheck = {
	clientId: string;
	website: string;
	score: number;
	isWeak: boolean;
	reasons: WebsiteReason[];
	checkedAt: string;
};

const millisecondsInADay = 86_400_000;

/** The register's address parameter that shows only the Prospects flagged for a website pitch. */
export const websitePitchParameter = 'pitch';

export const websitePitchLabel = 'Website pitch';

/** A Prospect whose site is weak is flagged for a website pitch; a lead moved back off Prospect is not. */
export function isWebsitePitch(stage: ClientStage, check: WebsiteCheck | null): boolean {
	if (stage !== approvedStage) return false;
	return check?.isWeak === true;
}

export function isCheckDue(check: WebsiteCheck | null, now: Date): boolean {
	if (check === null) return true;
	const ageInDays = (now.getTime() - new Date(check.checkedAt).getTime()) / millisecondsInADay;
	return ageInDays >= websiteRecheckDays;
}

export function describeWebsiteCheck(check: WebsiteCheck): string {
	const verdict = check.isWeak ? websitePitchLabel : 'Website fine';
	const reasons = describeWebsiteReasons(check.reasons);
	const why = reasons.length === 0 ? 'nothing found' : reasons.join('; ');
	return `${verdict}: scored ${check.score}/100 on ${formatBritishDate(check.checkedAt)} (${why})`;
}
