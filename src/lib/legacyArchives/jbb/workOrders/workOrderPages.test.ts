import { describe, expect, it } from 'vitest';
import { archivedWorkOrderLineOf, archivedWorkOrderOf } from './workOrderRecords';
import { workOrdersTabOf, type KeptWorkOrders } from './workOrdersTab';
import { purchaseOrderOf } from './purchaseOrderView';
import { totalOfGroups } from './workOrderTotals';
import type { KeptRow } from '../financials/financialsExport';

const project = 'made-up-project';
const keptOrders: KeptRow[] = [
	{ WorkOrderId: 'order-1', Number: '1', Status: '1', Title: 'Made-up walls', Value: '1000', SubcontractorId: 'company-1', AwardedByEmail: 'boss@made-up.example', AwardedAt: '2026-08-04T10:00:00Z' },
	{ WorkOrderId: 'order-2', Number: '0', Status: '0', Title: 'Made-up draft', Value: '200', SubcontractorId: 'company-1' },
	{ WorkOrderId: 'order-3', Number: '2', Status: '3', Title: 'Made-up cancelled', Value: '50', SubcontractorId: '' },
	{ WorkOrderId: 'order-4', Number: '3', Status: '1', Title: 'Made-up bare', Value: '90', SubcontractorId: '' }
];
const orders = keptOrders.map((fields) => archivedWorkOrderOf(fields, 'MU-2026-001'));
const lines = [
	{ WorkOrderLineId: 'line-1', WorkOrderId: 'order-1', CostCode: 'BRK', LineTotal: '750', SortOrder: '1', PaidToDate: '0' },
	{ WorkOrderLineId: 'line-2', WorkOrderId: 'order-1', CostCode: 'ROOF', LineTotal: '250', SortOrder: '2', PaidToDate: '0' }
].map(archivedWorkOrderLineOf);
const kept: KeptWorkOrders = {
	projectId: project,
	links: [{ WorkOrderId: 'order-1', ProjectId: project, XeroLedgerLineId: 'ledger-1', Amount: '800' }],
	ledgerLines: [{ XeroLedgerLineId: 'ledger-1', InvoiceTotal: '960', AmountDue: '480', InvoiceStatus: 'AUTHORISED' }],
	orders,
	lines,
	costCentres: [
		{ Code: 'BRK', Name: 'Made-up brickwork', IsActive: 'true', SortOrder: '1' },
		{ Code: 'ROOF', Name: 'Made-up roofing', IsActive: 'true', SortOrder: '2' }
	],
	subcontractors: [{ SubcontractorId: 'company-1', CompanyName: 'Made-up Masonry', AddressLine: '9 Made-up Yard', PaymentTermsDays: '14' }]
};

describe('the work orders pages', () => {
	it('keeps the drafts, the cancelled and the orders without lines apart', () => {
		const tab = workOrdersTabOf(kept, 'costCentre');
		expect(tab.drafts.map((listing) => listing.title)).toEqual(['Made-up draft']);
		expect(tab.cancelled.map((listing) => listing.title)).toEqual(['Made-up cancelled']);
		expect(tab.withoutLines.map((listing) => listing.title)).toEqual(['Made-up bare']);
		expect(tab.listings['order-1'].supplierName).toBe('Made-up Masonry');
	});

	it('adds the groups up, counting an order once', () => {
		const total = totalOfGroups(workOrdersTabOf(kept, 'costCentre').groups);
		expect(total).toMatchObject({ orderCount: 1, committed: 1000, paid: 400, remaining: 600, leftToInvoice: 200 });
	});

	it('prints the purchase order with what each line has been paid and who approved it', () => {
		const sheet = purchaseOrderOf(kept, 'ORDER-1', { Name: 'Made-up job' }, [{ Email: 'boss@made-up.example', DisplayName: 'Made-up Boss' }])!;
		expect(sheet).toMatchObject({ reference: 'MU-2026-001-WO-0001', supplierName: 'Made-up Masonry', jobName: 'Made-up job', linesTotal: 1000, paidTotal: 400, paymentTermsDays: 14 });
		expect(sheet.lines.map((each) => each.paid)).toEqual([300, 100]);
		expect(sheet.approval).toMatchObject({ isSigned: true, name: 'Made-up Boss' });
		expect(sheet.acceptance).toMatchObject({ isSigned: false });
	});

	it('finds no sheet for an order the project never kept', () => {
		expect(purchaseOrderOf(kept, 'order-9', {}, [])).toBeNull();
	});
});
