import type { VatObligation } from '$lib/data/books/hmrc/vatObligation';

/** The obligations in words, latest period first, each with the period key a return for it is sent under. */
export function describeVatObligations(organisationName: string, obligations: VatObligation[]): string {
	if (obligations.length === 0) return `${organisationName} has no VAT obligations read from HMRC yet.`;
	const lines = obligations.map(describeVatObligation);
	return `${organisationName}'s VAT obligations as HMRC last gave them, latest first:\n${lines.join('\n')}`;
}

function describeVatObligation(obligation: VatObligation): string {
	const { periodKey, periodStart, periodEnd, dueOn, status, receivedOn } = obligation;
	const standing = receivedOn === null ? `${status}, due ${dueOn}` : `${status}, received ${receivedOn}`;
	return `- ${periodStart} to ${periodEnd} (period key ${periodKey}): ${standing}`;
}
