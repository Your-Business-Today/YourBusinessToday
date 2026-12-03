/** What one sending did: sent, held back by the firm's opt-out, failed, or left for another day by the cap. */
export type SendingTally = { sent: number; withheld: number; failed: number; leftForLater: number; isEmailUnconfigured: boolean };

/** Nothing sent yet, the tally a sending starts from. */
export const noneSent: SendingTally = { sent: 0, withheld: 0, failed: 0, leftForLater: 0, isEmailUnconfigured: false };

/** The sending in a sentence, as the page and the connector say it straight after Send. */
export function describeSending(tally: SendingTally): string {
	const parts = [`${tally.sent} sent`];
	if (tally.withheld > 0) parts.push(`${tally.withheld} withheld because the firm asked us to stop`);
	if (tally.failed > 0) parts.push(`${tally.failed} could not be sent and can be sent again`);
	if (tally.leftForLater > 0) parts.push(`${tally.leftForLater} held back by today's limit, still ready to send tomorrow`);
	const sentence = `${parts.join(', ')}.`;
	if (tally.isEmailUnconfigured) return `${sentence} Email is not configured on this site, so nothing could go.`;
	return sentence;
}
