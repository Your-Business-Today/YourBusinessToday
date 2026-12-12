/** The limits a request to sign a document keeps, stated once: the migrations (0354, 0358), the doors and the form read them here. */
export const documentSigningLimits = {
	mostSigners: 20,
	longestSignerName: 200,
	longestEmail: 320,
	longestMessage: 2000,
	longestDeclineReason: 2000,
	mostReminders: 50,
	longestDaysOpen: 365,
	longestSignedName: 200,
	longestSignedPosition: 200,
	longestSigningFor: 200,
	longestAddress: 64,
	longestBrowser: 500,
	fingerprintLength: 64
} as const;

/** Whether the signers sign one after another, each sent their link when the one before has signed, or all at once. */
export const signingOrders = { inOrder: 'in_order', allAtOnce: 'all_at_once' } as const;

export type SigningOrder = (typeof signingOrders)[keyof typeof signingOrders];

export const everySigningOrder: SigningOrder[] = Object.values(signingOrders);

/** How long a link stays open when the sender names no date. */
export const defaultDaysOpen = 30;
