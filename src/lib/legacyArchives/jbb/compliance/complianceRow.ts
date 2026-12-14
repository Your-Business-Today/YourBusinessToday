import { isBelowPublicLiabilityRequirement, publicLiabilityCoverText } from './publicLiabilityCover';
import type { ArchivedComplianceDocument } from './archivedComplianceDocument';
import type { ComplianceStatus } from './complianceStanding';

/** A company as the register named it: its trades, the sites it was on and whether its cover had lapsed there. */
export type ComplianceCompany = {
	companyId: string;
	name: string;
	trades: string;
	onSiteAt: string[];
	hasLapsedInsurance: boolean;
	hasInsuranceOnFile: boolean;
};

/** One row of the register: a company's current document, or its missing documents. */
export type ComplianceRow = {
	key: string;
	company: ComplianceCompany;
	documentKind: string;
	fileName: string;
	fileId: string | null;
	expiresOn: string;
	publicLiabilityCover: string;
	isBelowPublicLiability: boolean;
	status: ComplianceStatus;
};

/** A row for one of the company's current documents, opening its stored file where the archive kept it. */
export function complianceRowOf(
	company: ComplianceCompany,
	document: ArchivedComplianceDocument,
	status: ComplianceStatus,
	fileIds: Map<string, string>
): ComplianceRow {
	return {
		key: document.documentId,
		company,
		documentKind: document.kind,
		fileName: document.fileName,
		fileId: fileIds.get(document.blobPath) ?? null,
		expiresOn: document.expiresOn,
		publicLiabilityCover: publicLiabilityCoverText(document.publicLiabilityCover),
		isBelowPublicLiability: isBelowPublicLiabilityRequirement(document.publicLiabilityCover),
		status
	};
}

/** The one row of a company with nothing on file. */
export function missingRowOf(company: ComplianceCompany): ComplianceRow {
	return {
		key: `missing-${company.companyId}`,
		company,
		documentKind: 'No documents on file',
		fileName: '',
		fileId: null,
		expiresOn: '',
		publicLiabilityCover: '',
		isBelowPublicLiability: false,
		status: 'missing'
	};
}

/** The note under a company on site: "On site · Alder Row, Birch Lane", or "" off site. */
export function onSiteNoteOf(company: ComplianceCompany): string {
	const { onSiteAt } = company;
	if (onSiteAt.length === 0) return '';
	return `On site · ${onSiteAt.join(', ')}`;
}

/** Whether the company was on site with its insurance lapsed, which the register marked in warning. */
export function isLapsedOnSite(company: ComplianceCompany): boolean {
	const { onSiteAt, hasLapsedInsurance } = company;
	return onSiteAt.length > 0 && hasLapsedInsurance;
}
