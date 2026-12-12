import { describe, expect, it } from 'vitest';
import { vatSetupFromForm } from './vatSetupForm';

function formOf(fields: Record<string, string>): FormData {
	const formData = new FormData();
	Object.entries(fields).forEach(([name, value]) => formData.set(name, value));
	return formData;
}

describe('the VAT form on the organisation Details tab', () => {
	it('reads a ticked box as registered', () => {
		const setup = vatSetupFromForm(formOf({ isVatRegistered: 'on', vatNumber: 'GB123456789', defaultVatRate: 'standard' }));
		expect(setup).toEqual({ isVatRegistered: true, vatNumber: 'GB123456789', defaultVatRate: 'standard' });
	});

	it('reads a box left empty as not registered', () => {
		expect(vatSetupFromForm(formOf({ defaultVatRate: 'standard' }))).toEqual({ isVatRegistered: false, vatNumber: '', defaultVatRate: 'standard' });
	});
});
