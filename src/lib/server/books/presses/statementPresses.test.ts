import { describe, expect, it } from 'vitest';
import { statementPresses } from './statementPresses';
import { pressParityOf } from './pressParity.fixture';

const anyId = '00000000-0000-4000-8000-000000000345';
const params = { supplierId: anyId, statementId: anyId };

function formHoldingEverything(): FormData {
	const form = new FormData();
	form.append('statementOn', '2026-11-30');
	[['2026-11-02', 'invoice', 'INV-7', '120.50'], ['', 'invoice', '', ''], ['2026-11-20', 'credit', 'CN-1', '20']].forEach(([lineOn, kind, reference, amount]) => {
		form.append('lineOn', lineOn);
		form.append('kind', kind);
		form.append('reference', reference);
		form.append('amount', amount);
	});
	form.append('lineId', anyId);
	form.append('expenseId', anyId);
	return form;
}

describe('every press on the supplier statement pages', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(statementPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form, params);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});

	it('sends each filled row of the statement as one line, leaving out a blank row', () => {
		const fields = statementPresses.fileStatement.fieldsOf(form, params) as { lines: unknown[] };
		expect(fields.lines).toEqual([
			{ lineOn: '2026-11-02', kind: 'invoice', reference: 'INV-7', amount: '120.50' },
			{ lineOn: '2026-11-20', kind: 'credit', reference: 'CN-1', amount: '20' }
		]);
	});
});
