import { cardDayOf } from '../progress/progressDates';
import type { ArchivedBidPackage } from './bidPackageRecords';
import { isOfPackage } from './bidPackageRecords';
import { companiesById, companyNameOf, type KeptBidPackages } from './keptBidPackages';
import type { KeptRow } from '../financials/financialsExport';

/** One row of the Bid Package Invites tab. */
export type BidPackageListing = {
	bidPackageId: string;
	reference: string;
	title: string;
	trade: string;
	status: string;
	isClosed: boolean;
	created: string;
	firmsApproached: string;
};

/** The tab's packages as the portal listed them: newest first, the closed ones last, each with the firms on its tender list. */
export function bidPackageListOf(kept: KeptBidPackages): BidPackageListing[] {
	const companies = companiesById(kept);
	const listed = [...kept.packages].sort(inListOrder);
	return listed.map((bidPackage) => listingOf(bidPackage, firmsOf(kept.recipients, bidPackage.bidPackageId, companies)));
}

/** The firms on a package's tender list in the order they were added, "Made-up Masonry, Made-up Roofing". */
export function firmsOf(recipients: KeptRow[], bidPackageId: string, companies: Map<string, KeptRow>): string {
	const onList = recipients.filter((fields) => isOfPackage(fields, bidPackageId)).sort(byInvitedAt);
	return onList.map((fields) => companyNameOf(companies.get((fields.SubcontractorId ?? '').toLowerCase()))).join(', ');
}

/** Recipients in the order they were added to the list. */
export function byInvitedAt(first: KeptRow, second: KeptRow): number {
	return (first.InvitedAt ?? '').localeCompare(second.InvitedAt ?? '');
}

function inListOrder(first: ArchivedBidPackage, second: ArchivedBidPackage): number {
	const closedFirst = Number(first.isClosed) - Number(second.isClosed);
	if (closedFirst !== 0) return closedFirst;
	return second.createdAt.localeCompare(first.createdAt);
}

function listingOf(bidPackage: ArchivedBidPackage, firmsApproached: string): BidPackageListing {
	const { bidPackageId, reference, title, trade, status, isClosed, createdAt } = bidPackage;
	return { bidPackageId, reference, title, trade, status, isClosed, created: cardDayOf(createdAt), firmsApproached };
}
