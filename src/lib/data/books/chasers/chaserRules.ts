import { sentToLimits } from '$lib/data/books/invoiceSendingRules';

/** Where a chaser stands (migration 0347 holds the same list). */
export const chaserStatuses = ['drafted', 'sent', 'withdrawn'] as const;
export type ChaserStatus = (typeof chaserStatuses)[number];

export const draftedChaser: ChaserStatus = 'drafted';
export const sentChaser: ChaserStatus = 'sent';
export const withdrawnChaser: ChaserStatus = 'withdrawn';

/** The limits a chaser is kept within (migration 0347 holds the same). */
export const chaserLimits = { longestSubject: 200, longestBody: 10_000, longestSendTo: sentToLimits.longest } as const;

/** Why a chaser was refused, each naming what it takes. */
export const chaserRefusals = {
	noSubject: 'subject is needed: the line the customer sees in their inbox.',
	subjectTooLong: `subject is at most ${chaserLimits.longestSubject} characters.`,
	noBody: 'body is needed: the words of the chaser, as the customer will read them.',
	bodyTooLong: `body is at most ${chaserLimits.longestBody} characters.`,
	sendToNotAnAddress: 'sendTo is an email address, such as accounts@example.com; leave it out to send to the customer’s email in the books.',
	noRecipient: 'This customer has no email in the books: give sendTo, or set their email with update_customer.',
	notDrafted: 'That chaser is not waiting to send: it was sent or withdrawn already. list_chaser_drafts lists those waiting.',
	nothingStillOwed: 'Every invoice this chaser covers has been paid since it was drafted, so it was not sent. Withdraw it.'
} as const;
