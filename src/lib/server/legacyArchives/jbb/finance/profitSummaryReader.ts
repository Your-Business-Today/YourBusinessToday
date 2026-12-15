import type { SupabaseClient } from "@supabase/supabase-js";
import { archivedProjectOf } from "$lib/legacyArchives/jbb/projects/archivedProject";
import type {
  FinancialsExport,
  KeptRow,
} from "$lib/legacyArchives/jbb/financials/financialsExport";
import { profitFactsOf } from "$lib/legacyArchives/jbb/finance/profit/profitFacts";
import { profitFiguresOf } from "$lib/legacyArchives/jbb/finance/profit/profitRow";
import type { ProfitProject } from "$lib/legacyArchives/jbb/finance/profit/profitSelection";
import { readFieldsOf } from "../progress/progressTables";
import {
  FinancialsTables,
  ProjectScopedTables,
} from "../financials/financialsTables";
import type { LegacyArchive } from "../../legacyArchiveRecord";

const ProfitTables = {
  ...FinancialsTables,
  invoices: "ValuationInvoices",
  budgets: "CostCodeBudgets",
} as const;
const profitScopedTables = new Set([
  ...ProjectScopedTables,
  ProfitTables.invoices,
  ProfitTables.budgets,
]);

type TableKey = keyof typeof ProfitTables;
type Tables = Record<TableKey, KeptRow[]>;

/** Every project's Profit Summary row, each read from the export's tables, every table read once. */
export async function readProfitProjects(
  supabase: SupabaseClient,
  archive: LegacyArchive,
): Promise<ProfitProject[]> {
  const keys = Object.keys(ProfitTables) as TableKey[];
  const read = await Promise.all(
    keys.map((key) => readFieldsOf(supabase, archive.id, ProfitTables[key])),
  );
  const tables = Object.fromEntries(
    keys.map((key, index) => [key, read[index]]),
  ) as Tables;
  return tables.projects.map((projectFields) =>
    profitProjectOf(projectFields, tables),
  );
}

function profitProjectOf(
  projectFields: KeptRow,
  tables: Tables,
): ProfitProject {
  const projectId = projectFields.ProjectId ?? "";
  const rows = tablesOfProject(tables, projectId);
  const { projects, invoices, budgets, ...kept } = rows;
  const financialsExport: FinancialsExport = { projectId, ...kept };
  const facts = profitFactsOf({
    projectFields,
    kept: financialsExport,
    invoices,
    budgets,
  });
  const { reference, name, stage, stageName } =
    archivedProjectOf(projectFields);
  return {
    project: { projectId, reference, name, stage, stageName },
    figures: profitFiguresOf(facts),
  };
}

function tablesOfProject(tables: Tables, projectId: string): Tables {
  const keys = Object.keys(ProfitTables) as TableKey[];
  const scoped = (key: TableKey) =>
    profitScopedTables.has(ProfitTables[key])
      ? tables[key].filter((fields) => fields.ProjectId === projectId)
      : tables[key];
  return Object.fromEntries(keys.map((key) => [key, scoped(key)])) as Tables;
}
