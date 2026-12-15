import { describe, expect, it } from 'vitest';
import { serviceCostPresses } from './serviceCostPresses';
import { pressParityOf } from './pressParity.fixture';

function formHoldingEverything(): FormData {
	const form = new FormData();
	['service', 'payerOrganisationId', 'billedOn', 'amount', 'billReference'].forEach((name) => form.append(name, 'typed'));
	return form;
}

describe('every press on the services register page', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(serviceCostPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});

	it('records a bill typed on the page as typed, never as read from a portal', () => {
		const fields = serviceCostPresses.recordServiceCost.fieldsOf(form);
		expect(fields).toMatchObject({ source: 'typed' });
	});
});
