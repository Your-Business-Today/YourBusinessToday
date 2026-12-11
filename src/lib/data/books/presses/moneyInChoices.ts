import type { BillingChoice } from '../organisationBilling';

/** What the forms that bill a customer offer: who to bill, the income account each line posts to, its cost centre, and today. */
export type MoneyInChoices = { customers: BillingChoice[]; incomeAccounts: BillingChoice[]; costCentres: BillingChoice[]; today: string };

const noAccount = '';

/** The income account a new line starts on: the first the books offer, as the Billing tab's schedule form starts it. */
export function firstIncomeAccountOf(choices: MoneyInChoices): string {
	const [first] = choices.incomeAccounts;
	return first?.id ?? noAccount;
}
