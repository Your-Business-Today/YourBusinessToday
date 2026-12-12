import type { BillingChoice } from '../organisationBilling';
import type { LineVatChoice } from '$lib/data/vat/lineVatChoice';

/** What the forms that bill a customer offer: who to bill, each line's income account, cost centre and VAT, and today. */
export type MoneyInChoices = { customers: BillingChoice[]; incomeAccounts: BillingChoice[]; costCentres: BillingChoice[]; vat: LineVatChoice; today: string };

const noAccount = '';

/** The income account a new line starts on: the first the books offer, as the Billing tab's schedule form starts it. */
export function firstIncomeAccountOf(choices: MoneyInChoices): string {
	const [first] = choices.incomeAccounts;
	return first?.id ?? noAccount;
}
