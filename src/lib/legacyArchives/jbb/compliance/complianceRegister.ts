import { archivedComplianceDocumentOf, isInsurance, type ArchivedComplianceDocument } from './archivedComplianceDocument';
import { readingRankOf, statusOn } from './complianceStanding';
import { sitesByCompany, tradesByCompany, type ComplianceExport } from './complianceExport';
import { complianceRowOf, missingRowOf, type ComplianceCompany, type ComplianceRow } from './complianceRow';

type RegisterReading = {
	documents: ArchivedComplianceDocument[];
	asAtDay: string;
	trades: Map<string, string>;
	sites: Map<string, string[]>;
	fileIds: Map<string, string>;
};

/** The register: a row per current document of every company that is not a prospect, or a Missing row where it has none. */
export function complianceRegisterOf(kept: ComplianceExport, asAtDay: string, fileIds: Map<string, string>): ComplianceRow[] {
	const documents = kept.documents.map(archivedComplianceDocumentOf).filter((document) => document.isCurrent);
	const reading = { documents, asAtDay, trades: tradesByCompany(kept), sites: sitesByCompany(kept), fileIds };
	const companies = kept.companies.filter((fields) => fields.IsProspect !== 'true');
	return companies.flatMap((fields) => rowsOfCompany(fields, reading)).sort(inReadingOrder);
}

function rowsOfCompany(fields: Record<string, string>, reading: RegisterReading): ComplianceRow[] {
	const { documents, asAtDay, fileIds } = reading;
	const companyId = fields.SubcontractorId ?? '';
	const held = documents.filter((document) => document.subcontractorId === companyId);
	const company = companyOf(fields, held, reading);
	if (held.length === 0) return [missingRowOf(company)];
	return held.map((document) => complianceRowOf(company, document, statusOn(document.expiresOn, asAtDay), fileIds));
}

function companyOf(fields: Record<string, string>, held: ArchivedComplianceDocument[], reading: RegisterReading): ComplianceCompany {
	const { asAtDay, trades, sites } = reading;
	const companyId = fields.SubcontractorId ?? '';
	const insurance = held.filter(isInsurance);
	const hasLapsedInsurance = insurance.some((document) => statusOn(document.expiresOn, asAtDay) === 'expired');
	return {
		companyId,
		name: fields.CompanyName ?? '',
		trades: trades.get(companyId) ?? '',
		onSiteAt: sites.get(companyId) ?? [],
		hasLapsedInsurance,
		hasInsuranceOnFile: insurance.length > 0
	};
}

function inReadingOrder(one: ComplianceRow, other: ComplianceRow): number {
	const byStatus = readingRankOf(one.status) - readingRankOf(other.status);
	if (byStatus !== 0) return byStatus;
	const byExpiry = expiryOrder(one) - expiryOrder(other);
	if (byExpiry !== 0) return byExpiry;
	return nameOf(one).localeCompare(nameOf(other));
}

function nameOf(row: ComplianceRow): string {
	const { company } = row;
	return company.name.toLowerCase();
}

function expiryOrder(row: ComplianceRow): number {
	if (row.expiresOn === '') return Number.MAX_SAFE_INTEGER;
	return Date.parse(row.expiresOn);
}
