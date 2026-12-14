import { keptAmountOf } from './valuationFigures';
import type { BadgeTone } from '$lib/components/site/badgeTones';

const draftStatus = '0';
const statusNames: Record<string, string> = { '0': 'Draft', '1': 'Issued', '2': 'Confirmed' };
const statusTones: Record<string, BadgeTone> = { '0': 'neutral', '1': 'progress', '2': 'positive' };

/** A valuation claim as the portal kept it, its statement's frozen footer read as numbers. */
export type ArchivedClaim = {
	claimId: string;
	projectId: string;
	claimNumber: number;
	displayName: string;
	status: string;
	isDraft: boolean;
	lockedAt: string;
	raisedBy: string;
	raisedAt: string;
	lastChangedBy: string;
	lastChangedAt: string;
	fields: Record<string, string>;
};

/** A claim from its archived row: named as the portal named it, "Claim 7" where it was given no name. */
export function archivedClaimOf(fields: Record<string, string>): ArchivedClaim {
	const claimNumber = keptAmountOf(fields, 'ClaimNumber');
	const name = (fields.Name ?? '').trim();
	const status = fields.Status ?? draftStatus;
	const lockedAt = fields.LockedAt ?? '';
	return {
		claimId: fields.ValuationClaimId ?? '',
		projectId: fields.ProjectId ?? '',
		claimNumber,
		displayName: name === '' ? `Claim ${claimNumber}` : name,
		status,
		isDraft: status === draftStatus && lockedAt === '',
		lockedAt,
		raisedBy: fields.RaisedByEmail ?? '',
		raisedAt: fields.RaisedAt ?? '',
		lastChangedBy: fields.LastChangedByEmail ?? '',
		lastChangedAt: fields.LastChangedAt ?? '',
		fields
	};
}

/** The claims newest first, as the claim picker lists them. */
export function claimsNewestFirst(claims: ArchivedClaim[]): ArchivedClaim[] {
	return [...claims].sort((first, second) => second.claimNumber - first.claimNumber);
}

/** The claim's status as the portal named it. */
export function claimStatusNameOf(claim: ArchivedClaim): string {
	return statusNames[claim.status] ?? claim.status;
}

/** The tone the claim's status badge takes. */
export function claimStatusToneOf(claim: ArchivedClaim): BadgeTone {
	return statusTones[claim.status] ?? 'neutral';
}
