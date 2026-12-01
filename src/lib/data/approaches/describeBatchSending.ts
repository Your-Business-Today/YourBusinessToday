/** What one sending of a batch did: sent, held back by the firm's opt-out, failed, or left for a later day by the cap. */
export type BatchSending = { sent: number; withheld: number; failed: number; leftForLater: number; isEmailUnconfigured: boolean };

/** The sending in a sentence, as the page shows it straight after an approval. */
export function describeBatchSending(sending: BatchSending): string {
	const parts = [`Approved. ${sending.sent} sent`];
	if (sending.withheld > 0) parts.push(`${sending.withheld} withheld because the firm asked us to stop`);
	if (sending.failed > 0) parts.push(`${sending.failed} could not be sent`);
	if (sending.leftForLater > 0) parts.push(`${sending.leftForLater} go on the next weekday's run`);
	const sentence = `${parts.join(', ')}.`;
	if (sending.isEmailUnconfigured) return `${sentence} Email is not configured on this site, so nothing could go.`;
	return sentence;
}
