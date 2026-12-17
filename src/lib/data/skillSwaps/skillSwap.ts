/** What a business says it will do, in its words, and where: the ad it puts up on the skill swap board. */
export type SkillSwapAdGiven = { offering: string; area: string };

/** One business's ad on the board, open until its poster accepts an offer. */
export type SkillSwapAd = SkillSwapAdGiven & {
	id: string;
	organisationId: string;
	tradingName: string;
	postedAt: string;
	closedAt: string | null;
	acceptedOfferId: string | null;
};

/** What another business will do in return for the ad's work. */
export type SkillSwapOffer = {
	id: string;
	adId: string;
	organisationId: string;
	tradingName: string;
	offering: string;
	offeredAt: string;
};

export const skillSwapLimits = { longestOffering: 200, longestArea: 80 } as const;

export const skillSwapFields = { organisationId: 'organisationId', adId: 'adId', offerId: 'offerId', offering: 'offering', area: 'area' } as const;

export const skillSwapRefusals = {
	offeringMissing: 'Say what the business will do, such as "I will paint your roof".',
	offeringTooLong: `What the business will do is at most ${skillSwapLimits.longestOffering} characters.`,
	areaMissing: 'Say where the work is: a town, a borough or a postcode.',
	areaTooLong: `Where the work is takes at most ${skillSwapLimits.longestArea} characters.`,
	notTrading: 'Only a manager of an organisation with a published business profile can swap skills for it.',
	noSuchAd: 'There is no skill swap ad with that id.',
	adClosed: 'That ad has already swapped, so it takes no more offers.',
	ownAd: 'A business cannot make an offer on its own ad.',
	alreadyOffered: 'That business has already made an offer on this ad.',
	notThePoster: "Only a manager of the business that posted the ad can accept an offer on it.",
	noSuchOffer: 'There is no offer with that id on this ad.'
} as const;
