import { describe, expect, it } from 'vitest';
import { buildMargins, noCostCentreName, type InvoiceEarned } from './buildMargins';
import { describeMargins } from './describeMargins';
import { marginOf } from './margins';

const invoice = (invoiceId: string, customerId: string, lines: InvoiceEarned['lines']): InvoiceEarned => ({
	invoiceId, printedNumber: invoiceId.toUpperCase(), customerId, customerName: customerId, issueDate: '2026-12-01', lines
});

const sources = {
	invoices: [
		invoice('inv-1', 'acme', [{ costCentreId: 'site-a', amount: 600 }, { costCentreId: 'site-b', amount: 400 }]),
		invoice('inv-2', 'acme', [{ costCentreId: null, amount: 500 }]),
		invoice('inv-3', 'bolt', [{ costCentreId: 'site-a', amount: 200 }])
	],
	costsByInvoice: new Map([['inv-1', 500], ['inv-3', 300]]),
	costCentreNames: new Map([['site-a', 'Site A'], ['site-b', 'Site B']])
};

describe('margins', () => {
	it('take gross profit from what was earned less the costs mapped, and the margin on what was earned', () => {
		expect(marginOf(1000, 500)).toEqual({ revenue: 1000, costs: 500, grossProfit: 500, marginPercent: 50 });
		expect(marginOf(0, 100).marginPercent).toBeNull();
	});

	it('show per invoice and customer, least profitable first', () => {
		const report = buildMargins({ start: '2026-12-01', end: '2026-12-31' }, sources);
		expect(report.invoices.map((line) => [line.invoiceId, line.grossProfit])).toEqual([['inv-3', -100], ['inv-1', 500], ['inv-2', 500]]);
		expect(report.customers.map((line) => [line.customerName, line.grossProfit, line.invoiceCount])).toEqual([['bolt', -100, 1], ['acme', 1000, 2]]);
		expect(report.total).toEqual({ revenue: 1700, costs: 800, grossProfit: 900, marginPercent: 52.9 });
	});

	it('share each invoice’s costs across its cost centres as its lines earned', () => {
		const report = buildMargins({ start: '2026-12-01', end: '2026-12-31' }, sources);
		const centres = Object.fromEntries(report.costCentres.map((line) => [line.costCentreName, [line.revenue, line.costs]]));
		expect(centres).toEqual({ 'Site A': [800, 600], 'Site B': [400, 200], [noCostCentreName]: [500, 0] });
		expect(describeMargins('Acme', report)).toContain('By cost centre:');
	});
});
