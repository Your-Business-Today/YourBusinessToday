import type { LineVatChoice } from '$lib/data/vat/lineVatChoice';
import type { BillingChoice } from '../organisationBilling';

/** What the forms for money out offer: the expense account a cost is coded to, its cost centre, the VAT its bill may carry, and today. */
export type MoneyOutChoices = { expenseAccounts: BillingChoice[]; costCentres: BillingChoice[]; vatChoice: LineVatChoice; today: string };

/** The bank page's match forms offer, beside the cost's choices, the issued invoices a payment in may settle. */
export type BankMatchChoices = MoneyOutChoices & { unpaidInvoices: BillingChoice[] };

/** The form that records a cost also offers the names already on the supplier register. */
export type CostFormChoices = MoneyOutChoices & { supplierNames: string[] };
