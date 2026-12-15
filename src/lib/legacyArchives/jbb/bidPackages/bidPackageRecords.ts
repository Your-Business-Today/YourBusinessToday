import type { KeptRow } from '../financials/financialsExport';
import { isKeptTrue, numberOf } from '../labour/labourFigures';

const statusNames: Record<string, string> = { '0': 'Draft', '1': 'Inviting', '2': 'QuotesReceived', '4': 'Awarded', '5': 'Closed' };
const closedStatus = '5';
const numberWidth = 4;

/** One bid package as the portal's BidPackages table kept it. */
export type ArchivedBidPackage = {
	bidPackageId: string;
	reference: string;
	title: string;
	trade: string;
	status: string;
	isClosed: boolean;
	createdAt: string;
	closedAt: string;
	isMaterialsApplicable: boolean;
	specificationSummary: string;
};

/** A bid package from its kept row, its status named as the portal's pill named it. */
export function archivedBidPackageOf(fields: KeptRow): ArchivedBidPackage {
	const status = fields.Status ?? '';
	return {
		bidPackageId: fields.BidPackageId ?? '',
		reference: referenceOf(numberOf(fields.Number)),
		title: fields.Title ?? '',
		trade: fields.Trade ?? '',
		status: statusNames[status] ?? status,
		isClosed: status === closedStatus,
		createdAt: fields.CreatedAt ?? '',
		closedAt: fields.ClosedAt ?? '',
		isMaterialsApplicable: isKeptTrue(fields.MaterialsApplicable),
		specificationSummary: fields.SpecificationSummary ?? ''
	};
}

/** Whether a kept row belongs to the package, the ids read without their case. */
export function isOfPackage(fields: KeptRow, bidPackageId: string): boolean {
	return (fields.BidPackageId ?? '').toLowerCase() === bidPackageId.toLowerCase();
}

function referenceOf(number: number): string {
	if (number <= 0) return '';
	return `BPI-${String(number).padStart(numberWidth, '0')}`;
}
