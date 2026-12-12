import { validateVatSetup, type VatSetup } from '$lib/data/vat/vatSetup';

const checkedBox = 'on';

/** The VAT setup a person sent from the organisation's VAT form, or the refusal of the part that does not fit. */
export function vatSetupFromForm(formData: FormData): VatSetup | string {
	return validateVatSetup({
		isVatRegistered: formData.get('isVatRegistered') === checkedBox,
		vatNumber: formData.get('vatNumber') ?? '',
		defaultVatRate: formData.get('defaultVatRate')
	});
}
