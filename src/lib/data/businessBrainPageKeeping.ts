/** The limits the columns of 0460 hold, stated once for the connector and the page's form. */
export const pageKeepingLimits = { longestOwnerRole: 120 } as const;

/** How a page is kept: the role that owns it, the day it was last checked, and when it was retired and into which page. */
export type PageKeeping = {
	ownerRole: string | null;
	lastCheckedOn: string | null;
	retiredAt: string | null;
	foldedIntoPageId: string | null;
};

/** A page nobody has taken on, checked or retired, which is also every page before 0460 has run. */
export const pageNotKeptYet: PageKeeping = { ownerRole: null, lastCheckedOn: null, retiredAt: null, foldedIntoPageId: null };

export function isPageRetired(keeping: PageKeeping): boolean {
	return keeping.retiredAt !== null;
}

/** What both doors say when a page is checked or retired. */
export const pageKeepingWords = {
	checked: 'Checked today.',
	retired: 'Retired. It has left search, the index and the chatbots, and still opens here with its history.',
	noSuchPage: 'The organisation has no page by that id.',
	alreadyRetired: 'That page is already retired, so there is nothing to check or retire.',
	foldedIntoItself: 'A page cannot be folded into itself: give the other page that took its knowledge in.',
	foldedIntoRetired: 'The page it was folded into is retired itself: give a page still in use.',
	noSuchFoldedInto: 'The organisation has no page by the id given as foldedIntoPageId.'
} as const;
