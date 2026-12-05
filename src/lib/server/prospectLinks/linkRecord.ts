import { linkReasons, type LinkReason, type LinkSignal } from '$lib/data/prospectLinks/linkReasons';

/** Where links are read and kept (0316): the pairs and groups are views; the directors and the decisions are tables. */
export const linkTables = {
	pairs: 'prospect_link_pairs',
	groups: 'linked_prospects',
	decisions: 'prospect_link_decisions',
	directors: 'picked_firm_directors'
} as const;

const knownReasons = Object.values(linkReasons) as string[];

/** One row of prospect_link_pairs as the signal it is, with the firm it links to. */
export function parsePairRow(row: Record<string, unknown>): LinkSignal & { otherCompanyNumber: string } {
	const reason = row.reason as string;
	const known = knownReasons.includes(reason) ? (reason as LinkReason) : linkReasons.linkedByHand;
	return { otherCompanyNumber: row.other_company_number as string, reason: known, detail: (row.detail ?? '') as string };
}
