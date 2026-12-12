/**
 * How long picking more reads accounts for, and then picks for. It runs in the background through the watch door, so together they stay
 * inside the door's five minutes rather than the time a person would wait.
 */
export const pickMoreReadingMilliseconds = 150_000;
export const pickMorePickingMilliseconds = 100_000;

/** Where a run of Pick more now has got, as its run keeps it. */
export const pickMoreStages = { reading: 'reading', picking: 'picking', finished: 'finished' } as const;
