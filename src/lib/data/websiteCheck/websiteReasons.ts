/** Each way a website can fall short, with how much it takes off a score of 100. */
export const websiteReasons = {
	noWebsite: { weight: 100, sentence: 'No website' },
	unreachable: { weight: 100, sentence: 'The site is down or does not answer' },
	parked: { weight: 100, sentence: 'The domain is parked or for sale' },
	noHttps: { weight: 20, sentence: 'No HTTPS, or its certificate fails' },
	notMobileFriendly: { weight: 25, sentence: 'Not mobile friendly: no viewport set' },
	slow: { weight: 10, sentence: 'Slow: the home page took over three seconds to load' },
	oldCopyright: { weight: 15, sentence: 'The copyright year is two or more years old' },
	oldBuilder: { weight: 15, sentence: 'Built with an old site builder' },
	flash: { weight: 20, sentence: 'Uses Flash' },
	tableLayout: { weight: 10, sentence: 'Laid out with tables' },
	noContactRoute: { weight: 15, sentence: 'No clear contact route: no phone link, email link or form' },
	brokenLinks: { weight: 10, sentence: 'Broken links or images' },
	noTitle: { weight: 5, sentence: 'No page title' },
	noDescription: { weight: 5, sentence: 'No page description' }
} as const;

export type WebsiteReason = keyof typeof websiteReasons;

/** Below this a Prospect's site is weak enough to pitch a better one. */
export const weakWebsiteScore = 70;

/** A Prospect's site is checked again once its last check is this old. */
export const websiteRecheckDays = 90;

const perfectScore = 100;

export function scoreWebsite(reasons: WebsiteReason[]): number {
	const lost = reasons.reduce((total, reason) => total + websiteReasons[reason].weight, 0);
	return Math.max(0, perfectScore - lost);
}

export function isWeakScore(score: number): boolean {
	return score < weakWebsiteScore;
}

export function describeWebsiteReasons(reasons: WebsiteReason[]): string[] {
	return reasons.map((reason) => websiteReasons[reason].sentence);
}
