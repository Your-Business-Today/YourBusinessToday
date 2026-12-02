/** Which picked firms a reading lists: all of them, those not yet looked for an email, or those ready to be approached. */
export const pickedListings = { all: 'all', needingEmail: 'needing_email', readyToApproach: 'ready_to_approach' } as const;

export type PickedListing = (typeof pickedListings)[keyof typeof pickedListings];
