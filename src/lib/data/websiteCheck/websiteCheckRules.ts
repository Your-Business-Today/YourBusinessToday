import type { WebsiteCheck } from './websiteCheck';

/** The limits client_website_checks holds a check to (migration 0298). */
export const websiteCheckLimits = { longestWebsite: 2048, mostReasons: 20, lowestScore: 0, highestScore: 100 } as const;

/** Why the check cannot be kept, or null when every value fits its column. */
export function validateWebsiteCheck(check: WebsiteCheck): string | null {
	if (check.website.length > websiteCheckLimits.longestWebsite) return `The website must be at most ${websiteCheckLimits.longestWebsite} characters.`;
	if (check.reasons.length > websiteCheckLimits.mostReasons) return `A check keeps at most ${websiteCheckLimits.mostReasons} reasons.`;
	const isScoreInRange = Number.isInteger(check.score) && check.score >= websiteCheckLimits.lowestScore && check.score <= websiteCheckLimits.highestScore;
	if (!isScoreInRange) return `The score must be a whole number from ${websiteCheckLimits.lowestScore} to ${websiteCheckLimits.highestScore}.`;
	return null;
}
