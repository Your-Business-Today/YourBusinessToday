import type { ProspectApproach } from './approach';

export const noRedraftAsks = 'No draft in the open batch is waiting for a redraft.';

/** The drafts a reviewer asked to be written again, as a Claude reads them before redrafting each. */
export function describeRedraftAsks(asks: ProspectApproach[]): string {
	if (asks.length === 0) return noRedraftAsks;
	return asks.map(describeAsk).join('\n\n');
}

function describeAsk(ask: ProspectApproach): string {
	const askedChange = ask.redraftNote ?? 'No note: write it better from what we know of the firm.';
	return [
		`Draft ${ask.id}, company number ${ask.companyNumber}, to ${ask.toEmail}`,
		`Asked to change: ${askedChange}`,
		`Subject: ${ask.subject}`,
		ask.body
	].join('\n');
}
