import { ruleSources } from './ruleSources';

export const vatRegistrationRules = {
	threshold: 90000,
	daysToRegister: 30,
	sourceUrl: ruleSources.vatRegistration
};

export const vatRateRules = {
	standardRate: 0.2,
	sourceUrl: ruleSources.vatRates
};

export const reverseChargeRules = {
	invoiceWording: 'Reverse charge: VAT Act 1994 Section 55A applies. Customer to pay the VAT to HMRC.',
	sourceUrl: ruleSources.vatReverseCharge
};
