/** Which picked firms a reading lists: all, those not yet looked for an email, those still being researched, or those ready to be approached. */
export const pickedListings = { all: 'all', needingEmail: 'needing_email', needingResearch: 'needing_research', readyToApproach: 'ready_to_approach' } as const;

export type PickedListing = (typeof pickedListings)[keyof typeof pickedListings];
