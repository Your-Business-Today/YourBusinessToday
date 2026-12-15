import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const madeUpLine = (id: string, description: string, quantity: string, rate: string, status: string, supplierId: string) => ({
	BoqLineItemId: id,
	ProjectId: alderRowId,
	Description: description,
	Unit: 'm2',
	Quantity: quantity,
	RateValue: rate,
	CostCode: 'MU-BRK',
	Discipline: '1',
	SupplierId: supplierId,
	Status: status
});

const madeUpRate = (id: string, trade: string, description: string, value: string, lastPricedAt: string) => ({
	RateId: id,
	Trade: trade,
	Description: description,
	Unit: 'm2',
	Value: value,
	SupplierName: 'Made-up Merchants',
	LastPricedAt: lastPricedAt
});

/** Made-up bill of quantities lines, inventory, cost codes and rates; never a row of a real export. */
export const madeUpStockTables: MadeUpExport = {
	BoqLineItems: [
		madeUpLine('mu-boq-1', 'Made-up facing brick', '12.5', '40.0000', '1', 'mu-stock-merchant'),
		madeUpLine('mu-boq-2', 'Made-up blockwork', '10', '25.5000', '0', '')
	],
	InventoryItems: [
		{ InventoryItemId: 'mu-inv-1', ProjectId: alderRowId, ProductName: 'Made-up mixer', ProductDetails: '110V', Location: 'Made-up compound', LocationDetails: 'By the gate', CreatedAt: '2026-06-01T09:00:00.0000000+00:00', Number: '1' },
		{ InventoryItemId: 'mu-inv-2', ProjectId: alderRowId, ProductName: 'Made-up scaffold tower', ProductDetails: '', Location: 'Made-up rear garden', LocationDetails: '', CreatedAt: '2026-07-01T09:00:00.0000000+00:00', Number: '2' }
	],
	CostCenters: [
		{ Code: 'MU-BRK', Name: 'Made-up brickwork', IsActive: 'true', SortOrder: '1' },
		{ Code: 'MU-OLD', Name: 'Made-up retired code', IsActive: 'false', SortOrder: '2' }
	],
	Rates: [madeUpRate('mu-rate-1', 'Made-up masonry', 'Made-up brick laying', '45.0000', '2026-11-20T00:00:00.0000000+00:00'), madeUpRate('mu-rate-2', 'Made-up carpentry', 'Made-up stud wall', '30.0000', '2025-01-10T00:00:00.0000000+00:00')],
	Subcontractors: [{ SubcontractorId: 'mu-stock-merchant', CompanyName: 'Made-up Merchants' }]
};

/** A made-up export of Alder Row with two bill of quantities lines, two inventory items, an active and a retired cost code and two rates, one stale. */
export function jbbArchiveStockHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...madeUpStockTables }, []);
}
