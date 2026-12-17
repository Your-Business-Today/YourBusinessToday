/** Why a received reply moved no firm: an automatic answer, or no single approach it answers. */
export const heldReasons = {
	automatic: 'automatic',
	noApproach: 'no_approach',
	severalFirms: 'several_firms'
} as const;

export type HeldReason = (typeof heldReasons)[keyof typeof heldReasons];

/** An email received at the reply address, as read from Resend: who sent it, to whom, and what it says. */
export type ReceivedReply = {
	resendEmailId: string;
	fromEmail: string;
	toEmails: string[];
	subject: string;
	textBody: string;
	htmlBody: string;
	headers: Record<string, string>;
};

/** Where a kept reply has got to: forwarded to consulting, and matched to its approach or held. */
export type KeptReply = { id: string; isForwarded: boolean; isPlaced: boolean };
