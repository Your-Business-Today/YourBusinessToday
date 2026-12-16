import { proposalStatusNameOf } from './leadWords';

/** One proposal sent to a lead as the portal's SalesProposals table kept it; who accepted it is kept, never the hash of their device. */
export type ArchivedProposal = {
	proposalId: string;
	version: number;
	title: string;
	basePrice: string;
	statusName: string;
	sentAt: string;
	acceptedAt: string;
	acceptedByName: string;
	acceptedPrice: string;
	declinedAt: string;
	declineReason: string;
};

/** A proposal from its kept row. */
export function archivedProposalOf(fields: Record<string, string>): ArchivedProposal {
	return {
		proposalId: fields.ProposalId ?? '',
		version: Number(fields.Version ?? ''),
		title: fields.Title ?? '',
		basePrice: fields.BasePrice ?? '',
		statusName: proposalStatusNameOf(fields.Status ?? ''),
		sentAt: fields.SentAt ?? '',
		acceptedAt: fields.AcceptedAt ?? '',
		acceptedByName: fields.AcceptedByName ?? '',
		acceptedPrice: fields.AcceptedPrice ?? '',
		declinedAt: fields.DeclinedAt ?? '',
		declineReason: fields.DeclineReason ?? ''
	};
}

/** A lead's proposals, the latest version first. */
export function proposalsNewestFirst(proposals: ArchivedProposal[]): ArchivedProposal[] {
	return [...proposals].sort((first, second) => second.version - first.version);
}

/** What became of a proposal, in one line: who accepted it and at what price, or why it was declined. */
export function proposalOutcomeOf(proposal: ArchivedProposal): string {
	if (proposal.acceptedByName !== '') return `Accepted by ${proposal.acceptedByName}`;
	if (proposal.declineReason !== '') return `Declined: ${proposal.declineReason}`;
	return '—';
}
