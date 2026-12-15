import { describe, expect, it } from 'vitest';
import { archivedWorkOrderLineOf, archivedWorkOrderOf } from './workOrderRecords';
import { billingByOrder, billingFor } from './workOrderPayments';
import { orderLineRowsOf } from './workOrderLines';
import { groupsByCostCentre, groupsBySupplier, unassignedCode } from './workOrderGroups';
import { stageOf } from './workOrderStatus';
import { summaryPartsOf } from './workOrderSummary';

const project = 'made-up-project';
const orders = [
	{ WorkOrderId: 'order-1', Number: '1', Status: '1', Title: 'Made-up brickwork', Value: '1000' },
	{ WorkOrderId: 'order-2', Number: '2', Status: '1', Title: 'Made-up roof', Value: '500' },
	{ WorkOrderId: 'order-3', Number: '0', Status: '0', Title: 'Made-up draft', Value: '200' },
	{ WorkOrderId: 'order-4', Number: '3', Status: '4', Title: 'Made-up rejected', Value: '50' }
].map((fields) => archivedWorkOrderOf(fields, 'MU-2026-001'));
const lines = [
	{ WorkOrderLineId: 'line-1', WorkOrderId: 'ORDER-1', CostCode: 'BRK ', LineTotal: '750', SortOrder: '1', PaidToDate: '0' },
	{ WorkOrderLineId: 'line-2', WorkOrderId: 'order-1', CostCode: 'ROOF', LineTotal: '250', SortOrder: '2', PaidToDate: '0' },
	{ WorkOrderLineId: 'line-3', WorkOrderId: 'order-2', CostCode: '', LineTotal: '500', SortOrder: '1', PaidToDate: '0' }
].map(archivedWorkOrderLineOf);
const kept = {
	projectId: project,
	links: [{ WorkOrderId: 'Order-1', ProjectId: project, XeroLedgerLineId: 'ledger-1', Amount: '800' }],
	ledgerLines: [{ XeroLedgerLineId: 'ledger-1', InvoiceTotal: '960', AmountDue: '480', InvoiceStatus: 'AUTHORISED' }]
};
const centres = [
	{ Code: 'ROOF', Name: 'Made-up roofing', IsActive: 'true', SortOrder: '1' },
	{ Code: 'BRK', Name: 'Made-up brickwork', IsActive: 'true', SortOrder: '2' }
];

describe('the work orders tab', () => {
	const billing = billingByOrder(orders, lines, kept);
	const rows = orderLineRowsOf(orders, lines, billing);

	it('spells references with the project and leaves an unnumbered draft as Draft', () => {
		expect(orders.map((order) => order.reference)).toEqual(['MU-2026-001-WO-0001', 'MU-2026-001-WO-0002', 'Draft', 'MU-2026-001-WO-0003']);
	});

	it('reads what has been billed and settled from the linked bills', () => {
		const first = billingFor(billing, orders[0])!;
		expect(first).toMatchObject({ invoiced: 800, paid: 400, remaining: 200, invoicing: 'Part invoiced', payment: 'Part paid' });
		expect(stageOf(orders[0], first.invoicing, first.payment)).toBe('Invoiced');
		expect(billingFor(billing, orders[1])!.payment).toBe('Not linked');
	});

	it('spreads the paid sum across the lines by value, live orders only', () => {
		expect(rows.map((row) => row.paid)).toEqual([300, 100, 0]);
		expect(rows.map((row) => row.invoicedShare)).toEqual([600, 200, 0]);
	});

	it('groups by cost centre in the master order, unassigned last', () => {
		const groups = groupsByCostCentre(rows, centres);
		expect(groups.map((group) => group.code)).toEqual(['ROOF', 'BRK', unassignedCode]);
		expect(groups[2].isPaidKnown).toBe(false);
	});

	it('groups by supplier name', () => {
		const groups = groupsBySupplier(rows, ({ order }) => (order.number === 1 ? 'Made-up Bricks' : ''));
		expect(groups.map((group) => group.name)).toEqual(['(unknown supplier)', 'Made-up Bricks']);
	});

	it('sums the issued orders and names the drafts apart', () => {
		const texts = summaryPartsOf(orders, billing).map((part) => part.text);
		expect(texts).toEqual([
			'2 work orders issued',
			'£1,500 committed',
			'£400 paid',
			'£600 remaining',
			'£500 on orders with no bill linked',
			'£200 in 1 draft awaiting approval †',
			'£800 invoiced against orders',
			'£700 left to invoice'
		]);
	});
});
