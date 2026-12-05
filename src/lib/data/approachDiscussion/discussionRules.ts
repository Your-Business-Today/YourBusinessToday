/** What a message in an email's discussion is: something said, a rewrite of the email, or a move in the ranking. */
export const discussionKinds = { said: 'said', redrafted: 'redrafted', ranked: 'ranked' } as const;

export type DiscussionKind = (typeof discussionKinds)[keyof typeof discussionKinds];

/** The column limits of approach_discussion_messages (0320), stated once for the door, the box and the migration. */
export const discussionLimits = { longestBody: 2000 } as const;

export const discussionRefusals = {
	empty: 'Say something: the message is empty. Nothing was posted.',
	tooLong: `That is too long: a message holds at most ${discussionLimits.longestBody} characters. Nothing was posted.`
} as const;

/** What a rewrite says of itself when its writer gave no account of what changed. */
export const rewroteWithoutSaying = 'Rewrote the email.';

/** Why the message cannot be posted, or null when it fits its column; never cut to fit. */
export function messageRefusal(body: string): string | null {
	const isEmpty = body.trim() === '';
	if (isEmpty) return discussionRefusals.empty;
	const isTooLong = body.trim().length > discussionLimits.longestBody;
	return isTooLong ? discussionRefusals.tooLong : null;
}
