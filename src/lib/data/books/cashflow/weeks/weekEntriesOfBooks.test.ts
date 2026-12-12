import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { CashflowItem } from '../cashflowItem';
import type { ScheduleToForecast } from '../forecastEntriesOfSchedules';
import { buildCashflowWeeks } from './cashflowWeeks';
import { forecastWeeksFrom, lastDayOfWeeks } from './forecastWeeks';
import { sharedCostCentreOf, weekEntriesOfBills, weekEntriesOfInvoices } from './weekEntriesOfBooks';
import { weekEntriesOfItems, weekEntriesOfSchedules } from './weekEntriesOfSources';

const weeks = forecastWeeksFrom('2026-12-11');
const span = { firstDay: weeks[0], lastDay: lastDayOfWeeks(weeks) };
const invoice = { invoiceId: 'invoice-1', printedNumber: 'INV-0007', customerName: 'Acme', owed: 600, costCentreId: null };
const bill = { expenseId: 'bill-1', supplier: 'Timber Co', description: 'Joists', amount: 250, group: 'suppliers' as const, costCentreId: 'site-a' };

const schedule: ScheduleToForecast & { id: string } = {
	id: 'schedule-1', title: 'Portal fees', customerName: 'Acme', frequency: 'monthly', nextInvoiceDate: '2027-01-01', covers: 'in_advance',
	paymentTermsDays: 0, sendsByItself: true, notes: '', isPaused: false, endsOn: null,
	lines: [{ description: 'Portal', quantity: 1, unitPrice: 1500, incomeAccountId: 'sales', costCentreId: null, vatRate: 'none' as const, vatPercent: 0 }]
};

describe('the weekly grid fed from the books', () => {
	it('lands an unpaid invoice as receipts in the week it falls due, and a late one in the first week', () => {
		const [due, late] = weekEntriesOfInvoices([{ ...invoice, dueDate: '2026-12-23' }, { ...invoice, dueDate: '2026-11-01' }], span);
		expect(due).toMatchObject({ day: '2026-12-23', group: 'receipts', direction: 'in', amount: 600, record: { kind: 'invoice', id: 'invoice-1' } });
		expect(late.day).toBe('2026-12-07');
	});

	it('lands an unpaid bill in its supplier’s group when it falls due, or the first week when it has no due day', () => {
		const [due, undated] = weekEntriesOfBills([{ ...bill, dueOn: '2027-01-08' }, { ...bill, dueOn: null }], span);
		expect(due).toMatchObject({ day: '2027-01-08', group: 'suppliers', direction: 'out', costCentreId: 'site-a', record: { kind: 'bill', id: 'bill-1' } });
		expect(undated.day).toBe('2026-12-07');
	});

	it('keeps an invoice against its lines’ cost centre only when every line shares one', () => {
		expect(sharedCostCentreOf(['site-a', 'site-a'])).toBe('site-a');
		expect(sharedCostCentreOf(['site-a', null])).toBeNull();
		expect(sharedCostCentreOf([])).toBeNull();
	});

	it('counts nothing twice: a schedule forecasts only from its next invoice date, so the invoice it raised before stands in its place', () => {
		const raised = weekEntriesOfInvoices([{ ...invoice, dueDate: '2026-12-01' }], span);
		const forecast = weekEntriesOfSchedules([schedule], span, 30);
		expect(forecast.map((entry) => entry.day)).toEqual(['2027-01-01', '2027-02-01', '2027-03-01']);
		expect([...raised, ...forecast].filter((entry) => entry.day < schedule.nextInvoiceDate)).toEqual(raised);
	});
});

describe('proposed items', () => {
	const hire: CashflowItem = { id: 'hire', title: 'Digger hire', direction: 'out', amount: 1000, repeats: 'monthly', firstMonth: '2026-12', lastMonth: null, notes: '' };
	const placings = new Map([['hire', { group: 'labour' as const, dayOfMonth: 15, isProposed: true }]]);
	const entries = weekEntriesOfItems({ items: [hire], placings, costCentres: new Map() }, span);

	it('show apart, and count in the cash only when the grid counts them', () => {
		const counted = buildCashflowWeeks({ openingBalance: 500, isCountingProposed: true }, weeks, entries);
		const leftOut = buildCashflowWeeks({ openingBalance: 500, isCountingProposed: false }, weeks, entries);
		const [, countedWeek] = counted.weeks;
		const [, leftOutWeek] = leftOut.weeks;
		expect(countedWeek).toMatchObject({ moneyOut: 1000, proposed: -1000, closingBalance: -500 });
		expect(leftOutWeek).toMatchObject({ moneyOut: 0, proposed: -1000, closingBalance: 500 });
	});

	it('are held to their column by 0349', () => {
		const migration = readFileSync('migrations/0349_books_cashflow_items_proposed.sql', 'utf8');
		expect(migration).toContain('add column if not exists is_proposed boolean not null default false');
	});
});
