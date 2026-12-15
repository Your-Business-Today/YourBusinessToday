import { isLapsing } from './complianceStanding';
import type { ComplianceCompany, ComplianceRow } from './complianceRow';

/** The register's summary line, as the portal wrote it under its title. */
export function complianceSummaryOf(rows: ComplianceRow[]): string {
	const companies = distinctCompanies(rows);
	const lapsing = rows.filter((row) => isLapsing(row.status)).length;
	const below = rows.filter((row) => row.isBelowPublicLiability).length;
	const onSite = companies.filter(isOnSite);
	const lapsedOnSite = onSite.filter((company) => company.hasLapsedInsurance).length;
	const nothingOnFile = onSite.filter((company) => !company.hasInsuranceOnFile).length;
	const lines = [
		`${companies.length} companies · ${lapsing} ${documentsWord(lapsing)} expired or due within 30 days.`,
		whenAny(below, `${below} insured under £5m public liability.`),
		whenAny(lapsedOnSite, `${lapsedOnSite} on site with insurance lapsed.`),
		whenAny(nothingOnFile, `${nothingOnFile} on site with nothing on file.`)
	];
	return lines.filter((line) => line !== '').join(' ');
}

function distinctCompanies(rows: ComplianceRow[]): ComplianceCompany[] {
	const byId = new Map(rows.map(({ company }) => [company.companyId, company]));
	return [...byId.values()];
}

function isOnSite(company: ComplianceCompany): boolean {
	const { onSiteAt } = company;
	return onSiteAt.length > 0;
}

function documentsWord(count: number): string {
	if (count === 1) return 'document';
	return 'documents';
}

function whenAny(count: number, line: string): string {
	if (count === 0) return '';
	return line;
}
