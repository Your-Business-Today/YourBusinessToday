import { tradesByCompany } from '../compliance/complianceExport';
import { isKeptTrue } from '../labour/labourFigures';
import { isOfPackage } from './bidPackageRecords';
import { byInvitedAt } from './bidPackageList';
import { approachOf, latestApproachTo, type ApproachKind, type BidPackageApproach } from './bidPackageApproaches';
import { momentOf } from './bidPackageDates';
import { companiesById, companyNameOf, type KeptBidPackages } from './keptBidPackages';
import type { KeptRow } from '../financials/financialsExport';

const recipientStatusNames: Record<string, string> = { '0': 'On list', '1': 'Responded', '2': 'Declined', '3': 'Won' };

/** One firm on a package's tender list, as the Invited to tender table showed it. */
export type TenderListEntry = {
	recipientId: string;
	companyName: string;
	email: string;
	isProspect: boolean;
	trades: string;
	added: string;
	status: string;
	latestApproach: ApproachKind;
};

/** A package's tender list and the approaches sent from it. */
export type BidPackageTender = { invited: TenderListEntry[]; approaches: BidPackageApproach[] };

/** Who was invited to tender for the package and every approach recorded, as the Tender list tab showed them. */
export function tenderOf(kept: KeptBidPackages, bidPackageId: string): BidPackageTender {
	const companies = companiesById(kept);
	const trades = tradesByCompany({ trades: kept.trades, companyTrades: kept.companyTrades });
	const recipients = kept.recipients.filter((fields) => isOfPackage(fields, bidPackageId)).sort(byInvitedAt);
	const sent = kept.approaches.filter((fields) => isOfPackage(fields, bidPackageId)).sort((first, second) => (first.SentAt ?? '').localeCompare(second.SentAt ?? ''));
	const invited = recipients.map((fields) => entryOf(fields, companies.get((fields.SubcontractorId ?? '').toLowerCase()), trades, sent));
	return { invited, approaches: sent.map((fields) => approachOf(fields, recipients, companies)) };
}

function entryOf(fields: KeptRow, company: KeptRow | undefined, trades: Map<string, string>, sent: KeptRow[]): TenderListEntry {
	const recipientId = fields.RecipientId ?? '';
	const email = (company?.ContactEmail ?? '').trim();
	const status = fields.Status ?? '';
	return {
		recipientId,
		companyName: companyNameOf(company),
		email,
		isProspect: isKeptTrue(company?.IsProspect),
		trades: trades.get(fields.SubcontractorId ?? '') ?? '',
		added: momentOf(fields.InvitedAt ?? ''),
		status: recipientStatusNames[status] ?? status,
		latestApproach: latestApproachTo(sent, recipientId, email)
	};
}
