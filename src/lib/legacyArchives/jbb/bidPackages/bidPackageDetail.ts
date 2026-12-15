import { cardDayOf } from '../progress/progressDates';
import { lineGroupsOf, type BidPackageLineGroup } from './bidPackageLines';
import { tenderOf, type BidPackageTender } from './bidPackageTender';
import type { ArchivedBidPackage } from './bidPackageRecords';
import type { KeptBidPackages } from './keptBidPackages';

const bulletMarks = /^[•\-\s]+/;

/** One bid package's page: its header, Details tab and Tender list tab. */
export type BidPackageDetail = {
	bidPackage: ArchivedBidPackage;
	closedNote: string;
	summaryLines: string[];
	lineGroups: BidPackageLineGroup[];
	tender: BidPackageTender;
};

/** The package's page as the portal showed it; none for a package the project never kept. */
export function bidPackageDetailOf(kept: KeptBidPackages, bidPackageId: string): BidPackageDetail | null {
	const wanted = bidPackageId.toLowerCase();
	const bidPackage = kept.packages.find((each) => each.bidPackageId.toLowerCase() === wanted);
	if (bidPackage === undefined) return null;
	const { bidPackageId: id } = bidPackage;
	return {
		bidPackage,
		closedNote: closedNoteOf(bidPackage),
		summaryLines: summaryLinesOf(bidPackage.specificationSummary),
		lineGroups: lineGroupsOf(kept, id),
		tender: tenderOf(kept, id)
	};
}

/** The summary's lines as the bullets the portal drew, their own bullet marks taken off. */
export function summaryLinesOf(summary: string): string[] {
	return summary
		.split('\n')
		.map((line) => line.replace(bulletMarks, '').trim())
		.filter((line) => line !== '');
}

function closedNoteOf(bidPackage: ArchivedBidPackage): string {
	if (!bidPackage.isClosed) return '';
	const closedOn = cardDayOf(bidPackage.closedAt);
	const when = closedOn === '' ? '' : ` on ${closedOn}`;
	return `Closed${when} — the tender ended with no winner selected.`;
}
