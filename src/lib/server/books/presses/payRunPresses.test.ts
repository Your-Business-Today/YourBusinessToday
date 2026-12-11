import { describe, expect, it } from 'vitest';
import { payRunPresses } from './payRunPresses';
import { pressParityOf } from './pressParity.fixture';

function formHoldingEverything(): FormData {
	const form = new FormData();
	form.append('payOn', '2026-12-18');
	['Acme Timber', 'Brook Electrical'].forEach((payee) => form.append('payee', payee));
	form.append('payRunId', '00000000-0000-4000-8000-000000000343');
	return form;
}

describe('every press on the Pay runs page', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(payRunPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form, { payRunId: '00000000-0000-4000-8000-000000000344' });
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});

	it('sends every ticked payee as one list', () => {
		expect(payRunPresses.drawUpPayRun.fieldsOf(form)).toEqual({ payOn: '2026-12-18', payees: ['Acme Timber', 'Brook Electrical'] });
	});
});
