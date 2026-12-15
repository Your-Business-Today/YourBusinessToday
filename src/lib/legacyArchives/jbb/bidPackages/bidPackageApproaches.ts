import type { KeptRow } from '../financials/financialsExport';
import { momentOf } from './bidPackageDates';
import { companyNameOf } from './keptBidPackages';

const approachNames: Record<string, string> = { '1': 'Informal', '2': 'Enquiry', '3': 'Full invitation to tender' };
const fullInvitation = '3';
/** The name an approach reads when none was recorded. */
export const notRecorded = 'Not recorded';

/** The type of an approach as its pill named it, and whether it was the full tender pack. */
export type ApproachKind = { name: string; isFullInvitation: boolean };

/** One approach sent from the package, as the Approaches sent table showed it. */
export type BidPackageApproach = { approachId: string; sent: string; to: string; approach: ApproachKind; subject: string; sentBy: string };

/** An approach from its kept row, addressed to the firm on the list it went to, else the address alone. */
export function approachOf(fields: KeptRow, recipients: KeptRow[], companies: Map<string, KeptRow>): BidPackageApproach {
	const email = fields.RecipientEmail ?? '';
	const recipient = recipients.find((row) => sameText(row.RecipientId, fields.RecipientId ?? ''));
	const company = recipient === undefined ? undefined : companies.get((recipient.SubcontractorId ?? '').toLowerCase());
	return {
		approachId: fields.BidPackageApproachId ?? '',
		sent: momentOf(fields.SentAt ?? ''),
		to: recipient === undefined ? email : `${companyNameOf(company)} · ${email}`,
		approach: kindOf(fields),
		subject: fields.Subject ?? '',
		sentBy: fields.SentByEmail ?? ''
	};
}

/** The type of the latest approach sent to a firm on the list, by its place on the list or its address; "Not recorded" for none. */
export function latestApproachTo(sent: KeptRow[], recipientId: string, email: string): ApproachKind {
	const toFirm = sent.filter((fields) => sameText(fields.RecipientId, recipientId) || (email !== '' && sameText(fields.RecipientEmail, email)));
	const latest = toFirm.at(-1);
	if (latest === undefined) return { name: notRecorded, isFullInvitation: false };
	return kindOf(latest);
}

function kindOf(fields: KeptRow): ApproachKind {
	const type = fields.ApproachType ?? '';
	return { name: approachNames[type] ?? notRecorded, isFullInvitation: type === fullInvitation };
}

function sameText(kept: string | undefined, other: string): boolean {
	return other !== '' && (kept ?? '').toLowerCase() === other.toLowerCase();
}
