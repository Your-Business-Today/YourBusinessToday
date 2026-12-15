import { describe, expect, it } from 'vitest';
import type { FinancialsExport } from './financialsExport';
import { financialsOf } from './financialsLines';

const project = 'project-1';

const tables = ['valuationLines', 'claims', 'claimLines', 'ledgerLines', 'costSplits', 'timesheetCovers', 'workOrderLinks', 'workOrders'];
const moreTables = ['workOrderLines', 'costProgress', 'timesheets', 'settlementVariances', 'workers', 'costCentres', 'costCentreGroups'];

function keptWith(rows: Partial<FinancialsExport>): FinancialsExport {
	const empty = Object.fromEntries([...tables, ...moreTables, 'costCentreGroupMembers'].map((table) => [table, []]));
	return { ...empty, projectId: project, ...rows } as FinancialsExport;
}

const centres = [
	{ Code: 'BRK', Name: 'Brickwork', IsActive: 'true', SortOrder: '1' },
	{ Code: 'ROOF', Name: 'Roofing', IsActive: 'true', SortOrder: '2' },
	{ Code: 'OLD', Name: 'Retired', IsActive: 'false', SortOrder: '3' }
];

describe('the financials of a project', () => {
	it('works each centre out from its sales, claim, spend and orders', () => {
		const financials = financialsOf(
			keptWith({
				costCentres: centres,
				valuationLines: [
					{ ValuationLineItemId: 'line-1', CostCode: 'BRK', LineAmount: '11000', LineType: '0' },
					{ ValuationLineItemId: 'line-2', CostCode: 'BRK', LineAmount: '5000', LineType: '3' }
				],
				claims: [
					{ ValuationClaimId: 'claim-1', ClaimNumber: '1' },
					{ ValuationClaimId: 'claim-2', ClaimNumber: '2' }
				],
				claimLines: [
					{ ValuationClaimId: 'claim-1', ValuationLineItemId: 'line-1', CumulativeClaimed: '1000' },
					{ ValuationClaimId: 'claim-2', ValuationLineItemId: 'line-1', CumulativeClaimed: '5500' }
				],
				ledgerLines: [
					{ XeroLedgerLineId: 'ledger-1', ProjectId: project, CostCenterCode: 'BRK', Net: '400', AllocationStatus: '1', Type: 'ACCPAY' },
					{ XeroLedgerLineId: 'ledger-2', ProjectId: project, CostCenterCode: 'BRK', Net: '100', AllocationStatus: '1', Type: 'ACCPAYCREDIT' }
				],
				workOrders: [{ WorkOrderId: 'order-1', ProjectId: project, Status: '1' }],
				workOrderLines: [{ WorkOrderId: 'order-1', CostCode: 'BRK', LineTotal: '6000' }]
			})
		);
		const brickwork = financials.lines.find((line) => line.code === 'BRK');
		expect(brickwork?.figures).toMatchObject({
			contractSales: 11000,
			claim: 5500,
			salesCompletion: 50,
			target: 10000,
			workOrders: 6000,
			nonWorkOrder: 300,
			committed: 6300,
			drawdown: 3700,
			overspend: 0,
			forecast: 10000,
			costOfSales: 300
		});
	});

	it('lists active centres by name, codes the master lacks, and roll-ups in place of their codes', () => {
		const financials = financialsOf(
			keptWith({
				costCentres: centres,
				valuationLines: [{ ValuationLineItemId: 'line-1', CostCode: 'ZZ-EXTRA', LineAmount: '100', LineType: '0' }],
				costCentreGroups: [{ CostCentreGroupId: 'group-1', ProjectId: project, Name: 'Envelope' }],
				costCentreGroupMembers: [{ CostCentreGroupId: 'group-1', CostCode: 'ROOF' }]
			})
		);
		expect(financials.lines.map((line) => [line.code, line.name, line.isGroup])).toEqual([['ZZ-EXTRA', '', false], ['BRK', 'Brickwork', false], ['', 'Envelope', true]]);
	});

	it('reads profit on a finalised centre instead of drawdown, and totals every code', () => {
		const financials = financialsOf(
			keptWith({
				costCentres: centres,
				valuationLines: [{ ValuationLineItemId: 'line-1', CostCode: 'ROOF', LineAmount: '2200', LineType: '0' }],
				costProgress: [{ CostCode: 'ROOF', CostCompletionPercent: '100', IsFinalised: 'true' }],
				timesheets: [{ CostCode: 'ROOF', Status: '1', CostAmount: '1500', WorkerId: 'worker-1' }]
			})
		);
		const roofing = financials.lines.find((line) => line.code === 'ROOF');
		expect(roofing?.figures).toMatchObject({ drawdown: 0, profitLoss: 700, isAllFinalised: true, costCompletion: 100 });
		const { total } = financials;
		expect(total).toMatchObject({ profitLoss: 700, costOfSales: 1500 });
	});

	it('adds up the labour waiting on approval', () => {
		const financials = financialsOf(
			keptWith({
				workers: [{ WorkerId: 'worker-1', HourlyRate: '20' }],
				timesheets: [{ CostCode: 'BRK', Status: '0', Hours: '7.5', WorkerId: 'worker-1' }]
			})
		);
		expect(financials.pendingLabour).toBe(150);
	});
});
