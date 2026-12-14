import { describe, expect, it } from 'vitest';
import { complianceRegisterOf } from './complianceRegister';
import { complianceSummaryOf } from './complianceSummary';
import type { ComplianceExport } from './complianceExport';
import { keptCertificatePath, madeUpComplianceTables } from '$lib/tests/pageChecks/madeUp/madeUpJbbArchiveCompliance';
import { projectTables } from '$lib/tests/pageChecks/madeUp/madeUpJbbArchiveProjects';

const kept: ComplianceExport = {
	companies: madeUpComplianceTables.Subcontractors,
	documents: madeUpComplianceTables.ComplianceDocuments,
	trades: madeUpComplianceTables.Trades,
	companyTrades: madeUpComplianceTables.SubcontractorTrades,
	workOrders: madeUpComplianceTables.WorkOrders,
	projects: projectTables.Projects
};
const fileIds = new Map([[keptCertificatePath, 'file-ash']]);
const rows = complianceRegisterOf(kept, '2026-12-10', fileIds);

describe('the archived compliance register', () => {
	it('reads every current document, worst first, and a Missing row for a company with none', () => {
		const read = rows.map(({ company, documentKind, status }) => [company.name, documentKind, status]);
		expect(read).toEqual([
			['Made-up Oak Groundworks', 'Public Liability Insurance', 'expired'],
			['Made-up Ash Roofing', 'Public Liability Insurance', 'expiringSoon'],
			['Made-up Oak Groundworks', 'CSCS card', 'current'],
			['Made-up Elm Glazing', 'No documents on file', 'missing']
		]);
	});

	it('shows the cover and links the kept certificate', () => {
		const [, ash] = rows;
		expect(ash.publicLiabilityCover).toBe('£2.5m');
		expect(ash.isBelowPublicLiability).toBe(true);
		expect(ash.fileId).toBe('file-ash');
	});

	it('says who is on site, but not on a completed project', () => {
		const [oak, ash] = rows.map(({ company }) => company.onSiteAt);
		expect(oak).toEqual(['Alder Row']);
		expect(ash).toEqual([]);
	});

	it('sums the register up as the portal did', () => {
		expect(complianceSummaryOf(rows)).toBe(
			'3 companies · 2 documents expired or due within 30 days. 1 insured under £5m public liability. 1 on site with insurance lapsed. 1 on site with nothing on file.'
		);
	});
});
