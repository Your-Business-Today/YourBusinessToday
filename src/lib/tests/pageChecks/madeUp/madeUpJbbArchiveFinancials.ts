import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const madeUpCentre = (code: string, name: string, sortOrder: string) => ({ Code: code, Name: name, IsActive: 'true', SortOrder: sortOrder });

const madeUpFinancialsTables: MadeUpExport = {
	CostCenters: [madeUpCentre('MU-BRK', 'Made-up brickwork', '1'), madeUpCentre('MU-ROOF', 'Made-up roofing', '2'), madeUpCentre('MU-PAINT', 'Made-up painting', '3')],
	ValuationLineItems: [
		{ ValuationLineItemId: 'mu-fin-line-1', ProjectId: alderRowId, CostCode: 'MU-BRK', LineAmount: '11000.0000', LineType: '0' },
		{ ValuationLineItemId: 'mu-fin-line-2', ProjectId: alderRowId, CostCode: 'MU-ROOF', LineAmount: '2200.0000', LineType: '0' }
	],
	ValuationClaims: [{ ValuationClaimId: 'mu-fin-claim-1', ProjectId: alderRowId, ClaimNumber: '1' }],
	ClaimLines: [{ ValuationClaimId: 'mu-fin-claim-1', ValuationLineItemId: 'mu-fin-line-1', CumulativeClaimed: '5500.0000' }],
	XeroLedgerLines: [{ XeroLedgerLineId: 'mu-fin-ledger-1', ProjectId: alderRowId, CostCenterCode: 'MU-BRK', Net: '300.0000', AllocationStatus: '1', Type: 'ACCPAY' }],
	WorkOrders: [{ WorkOrderId: 'mu-fin-order-1', ProjectId: alderRowId, Status: '1' }],
	WorkOrderLines: [{ WorkOrderId: 'mu-fin-order-1', CostCode: 'MU-BRK', LineTotal: '6000.0000' }],
	CostCentreCostProgress: [{ ProjectId: alderRowId, CostCode: 'MU-ROOF', CostCompletionPercent: '100', IsFinalised: 'true' }],
	Workers: [{ WorkerId: 'mu-fin-worker-1', HourlyRate: '20.0000' }],
	Timesheets: [
		{ ProjectId: alderRowId, CostCode: 'MU-ROOF', Status: '1', CostAmount: '1500.0000', WorkerId: 'mu-fin-worker-1' },
		{ ProjectId: alderRowId, CostCode: 'MU-BRK', Status: '0', Hours: '7.5', WorkerId: 'mu-fin-worker-1' }
	]
};

/** A made-up export of Alder Row with brickwork on order and half claimed, roofing locked at a profit, and painting left empty. */
export function jbbArchiveFinancialsHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...madeUpFinancialsTables }, []);
}
