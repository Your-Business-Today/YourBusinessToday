import { describe, expect, it } from 'vitest';
import { cashflowWeekPresses } from './cashflowWeekPresses';
import { pressParityOf } from './pressParity.fixture';

describe('placing a forecast item in the weekly grid from the Cashflow tab', () => {
	const form = new FormData();
	[['cashflowItemId', '00000000-0000-4000-8000-000000000348'], ['group', 'labour'], ['dayOfMonth', '15']].forEach(([name, value]) => form.append(name, value));

	it('runs the connector action that writes and takes every field it sends', () => {
		const parity = pressParityOf(cashflowWeekPresses.placeCashflowItem, form);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});
});
