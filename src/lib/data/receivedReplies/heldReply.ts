import { heldReasons, type HeldReason } from './receivedReply';

/** A received reply that moved no firm, as staff see it: who sent it, when, what it says and why it is held. */
export type HeldReply = { id: string; fromEmail: string; subject: string; firstLine: string; receivedAt: string; heldBecause: HeldReason };

export const heldReasonLabels: Record<HeldReason, string> = {
	[heldReasons.automatic]: 'an automatic reply, such as an out of office',
	[heldReasons.noApproach]: 'no approach of ours went to the sender or their domain',
	[heldReasons.severalFirms]: 'approaches went to several firms at the sender’s domain'
};

/** Whether a person may have written it, so it is shown first: everything held but an automatic reply. */
export function isWrittenByAPerson(reply: HeldReply): boolean {
	return reply.heldBecause !== heldReasons.automatic;
}

/** The held replies in words, for the connector: one line each with its id, the people's replies first. */
export function describeHeldReplies(replies: HeldReply[]): string {
	if (replies.length === 0) return 'No reply is held: every reply the site received is on its firm.';
	const ordered = [...replies.filter(isWrittenByAPerson), ...replies.filter((reply) => !isWrittenByAPerson(reply))];
	const lines = ordered.map(
		(reply) =>
			`- ${reply.id}: from ${reply.fromEmail} at ${reply.receivedAt}, "${reply.subject}": ${reply.firstLine} (held: ${heldReasonLabels[reply.heldBecause]})`
	);
	return [`${replies.length} held replies. Put one on its firm with place_held_reply.`, ...lines].join('\n');
}
