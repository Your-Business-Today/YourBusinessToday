import type { BillingChoice } from '../organisationBilling';

/** What the Cashflow page offers to keep a forecast item against: the cost centres in use, and the one each item is kept against now. */
export type ItemCostCentreChoices = { costCentres: BillingChoice[]; costCentreOfItem: Record<string, string> };
