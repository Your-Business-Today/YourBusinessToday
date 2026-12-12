import type { BooksSettings } from '../booksSettings';
import type { LedgerAccountType } from '../ledgerAccountTypes';
import type { BillingChoice } from '../organisationBilling';

/** An account as the Chart and settings page lists it, with whether the books opened it themselves and so keep its place. */
export type LedgerAccountRow = { id: string; code: string; name: string; accountType: LedgerAccountType; isSystem: boolean; isArchived: boolean };

/** A cost centre as the page lists it, with the project it is kept for, if any. */
export type CostCentreRow = { id: string; name: string; isArchived: boolean; projectId: string; projectName: string };

/** Everything the Chart and settings page shows and offers: the chart, the cost centres, the settings and the projects to keep a centre for. */
export type ChartPage = { accounts: LedgerAccountRow[]; costCentres: CostCentreRow[]; settings: BooksSettings | null; projects: BillingChoice[] };
