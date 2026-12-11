import { describe, expect, it } from 'vitest';
import type { Payable } from '../payables/payable';
import { billStates } from '../payables/billStanding';
import { agedBillsOf } from './agedBills';
import { agedStatementOf } from './agedStatements';
import { reportCsvOf, reportFileNameOf } from './reportCsv';
import { describeReport } from './describeReports';
import { inReportOrder, isReportKey } from './reportKeys';

const naming = { key: 'aged-bills', title: 'Aged bills', caption: 'As it stands today', nameLabel: 'Supplier' };

function payable(expenseId: string, supplier: string, amount: number, dueOn: string | null): Payable {
	return { expenseId, expenseDate: '2026-10-01', supplier, description: 'Parts', amount, reference: `REF-${expenseId}`, dueOn, fileUrl: '', isOverdue: false, standing: { state: billStates.notNeeded } };
}

const bills = agedBillsOf([payable('a', 'Acme', 100, '2026-12-20'), payable('b', 'acme ', 50, '2026-11-01'), payable('c', '=Bad', 25, null)], '2026-12-11');

describe('agedBillsOf', () => {
	it('ages each bill by its due day, or the day it came in, by supplier, the most owed first', () => {
		expect(bills.customers.map(({ customerName, total }) => [customerName, total])).toEqual([['Acme', 150], ['=Bad', 25]]);
		expect(bills.bands).toEqual({ notDue: 100, days1to30: 0, days31to60: 50, days61to90: 25, over90: 0 });
		expect(bills.total).toBe(175);
	});
});

describe('agedStatementOf', () => {
	const statement = agedStatementOf(naming, bills, () => null);

	it('gives a line for each supplier with its bands and total, and a total line', () => {
		expect(statement.figureLabels).toEqual(['Not yet due', '1 to 30 days', '31 to 60 days', '61 to 90 days', 'Over 90 days', 'Total']);
		expect(statement.rows.map(({ label }) => label)).toEqual(['Acme', '=Bad', 'Total']);
		expect(statement.rows[2].figures.map(({ amount }) => amount)).toEqual([100, 0, 50, 25, 0, 175]);
	});

	it('downloads as a CSV with figures to the penny and a name that would run as a formula kept as words', () => {
		const lines = reportCsvOf(statement).replace('﻿', '').split('\r\n');
		expect(lines[0]).toBe('Supplier,Not yet due,1 to 30 days,31 to 60 days,61 to 90 days,Over 90 days,Total');
		expect(lines[2]).toBe("'=Bad,0.00,0.00,0.00,25.00,0.00,25.00");
		expect(reportFileNameOf(statement, '2026-12-11')).toBe('aged-bills-2026-12-11.csv');
	});

	it('is read out line by line for the connector, with its download address', () => {
		const words = describeReport('Harbour', statement, 'https://example.test/download');
		expect(words).toContain('- Total: Not yet due £100.00');
		expect(words).toContain('Download as a spreadsheet: https://example.test/download');
	});
});

describe('reportKeys', () => {
	it('knows the six reports and lists them in the section’s order', () => {
		expect(isReportKey('aged-debts')).toBe(true);
		expect(isReportKey('cashflow')).toBe(false);
		const listed = inReportOrder([{ key: 'aged-bills' }, { key: 'profit-and-loss' }, { key: 'trial-balance' }]);
		expect(listed.map(({ key }) => key)).toEqual(['trial-balance', 'profit-and-loss', 'aged-bills']);
	});
});
