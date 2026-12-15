import type { KeptRow } from '../financials/financialsExport';
import type { ArchivedBidPackage } from './bidPackageRecords';

/** A project's bid packages and every row their pages read, kept as the export held them. */
export type KeptBidPackages = {
	packages: ArchivedBidPackage[];
	recipients: KeptRow[];
	lineItems: KeptRow[];
	approaches: KeptRow[];
	subcontractors: KeptRow[];
	trades: KeptRow[];
	companyTrades: KeptRow[];
	costCentres: KeptRow[];
	boqLines: KeptRow[];
	variations: KeptRow[];
};

/** Each company's kept row, by its id read without case. */
export function companiesById(kept: KeptBidPackages): Map<string, KeptRow> {
	return new Map(kept.subcontractors.map((fields) => [(fields.SubcontractorId ?? '').toLowerCase(), fields]));
}

/** A kept company's name, "—" where the export kept none. */
export function companyNameOf(company: KeptRow | undefined): string {
	return company?.CompanyName ?? '—';
}
