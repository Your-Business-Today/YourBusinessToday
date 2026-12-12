import { noVat, type LineVatRate } from './lineVatRates';
import type { VatSetup } from './vatSetup';

/** What a form's lines offer of VAT: whether a rate is asked for at all, and the rate a new line starts at. */
export type LineVatChoice = { isVatRegistered: boolean; defaultRate: LineVatRate };

/** The choice an organisation's setup gives its lines: none at all until it is registered. */
export function lineVatChoiceOf({ isVatRegistered, defaultVatRate }: VatSetup): LineVatChoice {
	return { isVatRegistered, defaultRate: isVatRegistered ? defaultVatRate : noVat };
}

/** The choice of an organisation not VAT registered: no rate asked for, and none charged. */
export const noVatCharged: LineVatChoice = { isVatRegistered: false, defaultRate: noVat };
