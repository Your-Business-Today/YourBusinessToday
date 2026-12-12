import { describe, expect, it } from 'vitest';
import { chartPresses } from './chartPresses';
import { pressParityOf } from './pressParity.fixture';

const typedNames = ['code', 'name', 'accountType', 'accountCode', 'accountId', 'costCentreId', 'projectId', 'companyName', 'companyAddress'];
const moreTypedNames = ['companyEmail', 'paymentInstructions', 'bankAccountName', 'bankAccountNumber', 'bankSortCode', 'invoicePrefix'];

function formHoldingEverything(): FormData {
	const form = new FormData();
	[...typedNames, ...moreTypedNames].forEach((name) => form.append(name, 'typed'));
	['paymentTermsDays', 'financialYearStartMonth', 'nextInvoiceNumber'].forEach((name) => form.append(name, '30'));
	return form;
}

describe('every press on the Chart and settings page', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(chartPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});

	it('sends the settings that count as whole numbers, and an emptied text setting empty so it clears', () => {
		const settings = new FormData();
		settings.append('companyAddress', '');
		settings.append('paymentTermsDays', '14');
		expect(chartPresses.changeBooksSettings.fieldsOf(settings)).toMatchObject({ companyAddress: '', paymentTermsDays: 14 });
	});

	it('keeps a cost centre for no project when none is chosen', () => {
		const choice = new FormData();
		choice.append('costCentreId', 'centre');
		choice.append('projectId', '');
		expect(chartPresses.setCostCentreProject.fieldsOf(choice)).toEqual({ costCentreId: 'centre' });
	});
});
