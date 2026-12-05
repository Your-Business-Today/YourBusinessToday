/**
 * The column limits of prospect_approaches (0301), stated once for the door, the review page and the migration.
 * The email limit is emailAddressLimits.longestAddress, read where the address is checked.
 */
export const approachLimits = { longestSubject: 200, longestBody: 5000 } as const;

/**
 * The most approach emails YBT sends in one UK day, reviewed or automatic. A new sending address that mails hundreds
 * of strangers on its first day is marked as spam, so the pipeline grows by days, not by bursts.
 */
export const approachesPerDay = 25;

/** Where one drafted email has got to. Removed is taken out, by a skip or by a batch rejected before the Pipeline. */
export const approachStates = {
	drafted: 'drafted',
	removed: 'removed',
	sent: 'sent',
	failed: 'failed',
	withheld: 'withheld'
} as const;

export type ApproachState = (typeof approachStates)[keyof typeof approachStates];

/** True while an email has not gone and has not been taken out: drafted, or failed on an earlier try. */
export function isWaitingToGo(state: ApproachState): boolean {
	return state === approachStates.drafted || state === approachStates.failed;
}

/** What the review of a batch decided; a batch with no outcome is the open one, still being drafted into. */
export const batchOutcomes = { approved: 'approved', rejected: 'rejected' } as const;

export type BatchOutcome = (typeof batchOutcomes)[keyof typeof batchOutcomes];

/** Why a company is on suppressed_companies when it replied to an approach that it did not want to hear more. */
export const declinedReason = 'Replied to an approach from Your Business Today that it did not want to hear more';

/** Why a company is on suppressed_companies when someone skipped it on the Pipeline. */
export const skippedReason = 'Skipped on the Pipeline';

/** Why a company is on suppressed_companies when it was the firm itself that asked. */
export const optedOutReason = 'Asked to stop approach emails from Your Business Today';
