import { describe, expect, it } from 'vitest';
import { keptFinancialsProject, keptFinancialsWith } from '$lib/tests/keptFinancialsExport';
import { targetCostOf } from './costCentreSummary';
import { financialsOf } from './financialsLines';
import { packagesOf } from './reconciliationPackages';
import { unpackagedScopeOf } from './unpackagedScope';

const project = keptFinancialsProject;

const kept = keptFinancialsWith({
	costCentres: [{ Code: 'ROOF', Name: 'Roofing', IsActive: 'true', SortOrder: '1' }],
	valuationLines: [{ ValuationLineItemId: 'line-1', CostCode: 'ROOF', LineAmount: '10000', LineType: '0', Description: 'Made-up roof' }],
	claims: [{ ValuationClaimId: 'claim-1', ClaimNumber: '1' }],
	claimLines: [{ ValuationClaimId: 'claim-1', ValuationLineItemId: 'line-1', CumulativeClaimed: '5000' }],
	workOrders: [
		{ WorkOrderId: 'order-1', ProjectId: project, Status: '1', Number: '1', SubcontractorId: 'company-1' },
		{ WorkOrderId: 'order-2', ProjectId: project, Status: '1', Number: '2', SubcontractorId: 'company-1' }
	],
	workOrderLines: [
		{ WorkOrderId: 'order-1', CostCode: 'ROOF', LineTotal: '3000' },
		{ WorkOrderId: 'order-2', CostCode: 'ROOF', LineTotal: '1000' }
	],
	subcontractors: [{ SubcontractorId: 'company-1', CompanyName: 'Made-up Roofers' }],
	packages: [
		{ ReconciliationPackageId: 'package-1', ProjectId: project, Name: 'Roof', IsLocked: 'false' },
		{ ReconciliationPackageId: 'package-2', ProjectId: project, Name: 'Closed', IsLocked: 'true', LockedSalesValue: '900', LockedProfitLoss: '-50' }
	],
	packageOrders: [{ ReconciliationPackageId: 'package-1', ProjectId: project, WorkOrderId: 'order-1' }],
	packageSalesLines: [{ ReconciliationPackageId: 'package-1', ProjectId: project, ValuationLineItemId: 'line-1', Amount: '6000' }]
});

describe('the reconciliation packages of a project', () => {
	it('works an open package out from its members', () => {
		const roof = packagesOf(kept).find((each) => each.name === 'Roof');
		expect(roof).toMatchObject({ sales: 6000, claimed: 3000, target: targetCostOf(6000), woCommitted: 3000, workOrderCount: 1 });
		expect(roof?.drawdown).toBe(targetCostOf(6000) - 3000);
	});

	it('reads a locked package at the figures frozen when it was locked', () => {
		const closed = packagesOf(kept).find((each) => each.name === 'Closed');
		expect(closed).toMatchObject({ isLocked: true, sales: 900, profitLoss: -50 });
	});

	it('nets the packaged scope off its centre and adds the package as a line', () => {
		const { netted, gross } = financialsOf(kept);
		const roofingFigures = (lines: typeof netted.lines) => lines.find((line) => line.code === 'ROOF')?.figures;
		expect(roofingFigures(gross.lines)?.contractSales).toBe(10000);
		expect(roofingFigures(netted.lines)?.contractSales).toBe(4000);
		expect(netted.lines.some((line) => line.isPackage)).toBe(true);
	});

	it('lists what no package holds yet', () => {
		const unpackaged = unpackagedScopeOf(kept, 'MU-1');
		expect(unpackaged.orders).toEqual([{ reference: 'MU-1-WO-0002', companyName: 'Made-up Roofers', amount: 1000 }]);
		expect(unpackaged.salesLines).toMatchObject([{ code: 'ROOF', remaining: 4000 }]);
	});
});
