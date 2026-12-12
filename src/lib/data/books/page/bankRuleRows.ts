import type { BillingChoice } from '../organisationBilling';

/** A bank rule as the Bank page lists it: its id, and what every line it covers always is, in words. */
export type BankRuleRow = { id: string; saysWhat: string };

/** The Bank page's rules, and the accounts other than costs a rule may move money to or from. */
export type BankRulesPanel = { rules: BankRuleRow[]; otherAccounts: BillingChoice[] };
