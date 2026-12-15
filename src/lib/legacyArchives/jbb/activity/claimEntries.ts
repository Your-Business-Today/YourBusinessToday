import type { KeptRow } from '../financials/financialsExport';
import type { ActivityEntry } from './activitySources';

type ClaimStage = { field: string; words: (reference: string) => string };

const claimStages: ClaimStage[] = [
	{ field: 'RaisedAt', words: (reference) => `raised claim ${reference}` },
	{ field: 'SubmittedAt', words: (reference) => `recorded ${reference} sent` },
	{ field: 'ApprovedAt', words: (reference) => `${reference} approved` },
	{ field: 'IssuedAt', words: (reference) => `issued ${reference}` },
	{ field: 'PaidAt', words: (reference) => `${reference} paid` }
];

/** Each stage a valuation claim reached, nobody named, as the feed showed it. */
export function claimEntriesOf(claims: KeptRow[]): ActivityEntry[] {
	return claims.flatMap((claim) => {
		const reference = claim.Reference ?? '';
		const reached = claimStages.filter((stage) => (claim[stage.field] ?? '') !== '');
		return reached.map((stage) => ({ key: `claim-${claim.ValuationInvoiceId ?? ''}-${stage.field}`, at: claim[stage.field] ?? '', stamp: '', what: stage.words(reference) }));
	});
}
