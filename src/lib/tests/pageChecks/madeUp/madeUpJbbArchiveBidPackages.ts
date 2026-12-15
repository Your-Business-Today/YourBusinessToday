import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const madeUpPackage = (bidPackageId: string, number: string, title: string, status: string, more: Record<string, string>) => ({
	BidPackageId: bidPackageId,
	ProjectId: alderRowId,
	Number: number,
	Title: title,
	Trade: 'Made-up roofing',
	Status: status,
	CreatedAt: '2026-08-03T09:00:00.0000000+00:00',
	MaterialsApplicable: 'false',
	...more
});

const madeUpBidPackagesTables: MadeUpExport = {
	BidPackages: [
		madeUpPackage('mu-bp-package-1', '1', 'Made-up roof tiling', '1', { MaterialsApplicable: 'true', SpecificationSummary: '• Made-up clay tiles\n• Made-up battens' }),
		madeUpPackage('mu-bp-package-2', '2', 'Made-up guttering', '5', { ClosedAt: '2026-09-01T09:00:00.0000000+00:00' })
	],
	BidPackageLineItems: [
		{ LineItemId: 'mu-bp-line-1', BidPackageId: 'mu-bp-package-1', Description: 'Made-up tile the main roof', Unit: 'm2', Quantity: '120.0000', Trade: 'Made-up roofing', CostCode: 'MU-ROOF', SortOrder: '1', Coverage: '1' },
		{ LineItemId: 'mu-bp-line-2', BidPackageId: 'mu-bp-package-1', Description: 'Made-up ridge tiles', Unit: 'm', Quantity: '14.0000', Trade: 'Made-up roofing', CostCode: '', SortOrder: '2', Coverage: '0' }
	],
	BidPackageRecipients: [
		{ RecipientId: 'mu-bp-recipient-1', BidPackageId: 'mu-bp-package-1', SubcontractorId: 'mu-bp-company-1', Status: '1', InvitedAt: '2026-08-04T09:00:00.0000000+00:00' },
		{ RecipientId: 'mu-bp-recipient-2', BidPackageId: 'mu-bp-package-1', SubcontractorId: 'mu-bp-company-2', Status: '0', InvitedAt: '2026-08-05T09:00:00.0000000+00:00' }
	],
	BidPackageApproaches: [
		{
			BidPackageApproachId: 'mu-bp-approach-1',
			BidPackageId: 'mu-bp-package-1',
			RecipientId: 'mu-bp-recipient-1',
			RecipientEmail: 'tiles@made-up.example',
			ApproachType: '3',
			Subject: 'Made-up invitation to tender',
			SentByEmail: 'estimator@made-up.example',
			SentAt: '2026-08-06T10:00:00.0000000+00:00'
		}
	],
	Subcontractors: [
		{ SubcontractorId: 'mu-bp-company-1', CompanyName: 'Made-up Tilers', ContactEmail: 'tiles@made-up.example', IsProspect: 'false' },
		{ SubcontractorId: 'mu-bp-company-2', CompanyName: 'Made-up Roof Co', ContactEmail: '', IsProspect: 'true' }
	],
	CostCenters: [{ Code: 'MU-ROOF', Name: 'Made-up roofing', IsActive: 'true', SortOrder: '1' }]
};

/** A made-up export of Alder Row with one package out to tender, a full invitation sent to one firm, and a closed package. */
export function jbbArchiveBidPackagesHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...madeUpBidPackagesTables }, []);
}
