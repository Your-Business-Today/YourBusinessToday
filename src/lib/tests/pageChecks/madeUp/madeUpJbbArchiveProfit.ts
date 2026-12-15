import {
  jbbArchiveHoldingOf,
  type MadeUpExport,
} from "./madeUpJbbArchiveExport";
import { madeUpFinancialsTables } from "./madeUpJbbArchiveFinancials";
import { alderRowId, projectTables } from "./madeUpJbbArchiveProjects";
import type { MadeUpData } from "../standIn/madeUpData";

const madeUpProfitTables: MadeUpExport = {
  ValuationInvoices: [
    {
      ValuationInvoiceId: "mu-profit-invoice-1",
      ProjectId: alderRowId,
      Status: "2",
      Amount: "5000.0000",
      DepositCredited: "0.0000",
    },
    {
      ValuationInvoiceId: "mu-profit-invoice-2",
      ProjectId: alderRowId,
      Status: "0",
      Amount: "900.0000",
      DepositCredited: "0.0000",
    },
  ],
  CostCodeBudgets: [
    {
      CostCodeBudgetId: "mu-profit-budget-1",
      ProjectId: alderRowId,
      CostCode: "MU-BRK",
      AllocatedAmount: "9000.0000",
    },
  ],
};

/** A made-up export of three projects: Alder Row priced, budgeted, ordered and half certified, Birch Lane with nothing yet, and Cedar Court finished. */
export function jbbArchiveProfitHolding(): MadeUpData {
  return jbbArchiveHoldingOf(
    { ...projectTables, ...madeUpFinancialsTables, ...madeUpProfitTables },
    [],
  );
}
