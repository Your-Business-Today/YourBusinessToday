import type { SupabaseClient } from "@supabase/supabase-js";
import {
  acknowledgementCountsOf,
  versionKeyOf,
} from "$lib/legacyArchives/jbb/manual/manualVersions";
import {
  archivedManualModuleOf,
  modulesInManualOrder,
  type ArchivedManualModule,
} from "$lib/legacyArchives/jbb/manual/archivedManualModule";
import { readFieldsOf } from "../progress/progressTables";
import type { LegacyArchive } from "../../legacyArchiveRecord";

/** The export's tables the site manual's pages read, by the names the portal's export gave them. */
export const ManualTables = {
  modules: "ManualModules",
  versions: "ManualModuleVersions",
  acknowledgements: "ManualAcknowledgements",
} as const;

/** The manual's kept rows: every module, every approved version and every acknowledgement. */
export async function readManualIn(
  supabase: SupabaseClient,
  archive: LegacyArchive,
) {
  const [moduleRows, versionRows, acknowledgementRows] = await Promise.all([
    readFieldsOf(supabase, archive.id, ManualTables.modules),
    readFieldsOf(supabase, archive.id, ManualTables.versions),
    readFieldsOf(supabase, archive.id, ManualTables.acknowledgements),
  ]);
  const counts = acknowledgementCountsOf(acknowledgementRows);
  const modules = moduleRows.map((fields) =>
    archivedManualModuleOf(fields, publishedCountOf(fields, counts)),
  );
  return {
    modules: modulesInManualOrder(modules),
    versionRows,
    acknowledgementRows,
    counts,
  };
}

/** Every module of the manual in its order, each with how many read its published version. */
export async function readManualModulesIn(
  supabase: SupabaseClient,
  archive: LegacyArchive,
): Promise<ArchivedManualModule[]> {
  const { modules } = await readManualIn(supabase, archive);
  return modules;
}

function publishedCountOf(
  fields: Record<string, string>,
  counts: Map<string, number>,
): number {
  const key = versionKeyOf(
    fields.ManualModuleId ?? "",
    Number(fields.PublishedVersion ?? "0"),
  );
  return counts.get(key) ?? 0;
}
