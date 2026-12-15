import { error } from "@sveltejs/kit";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  acknowledgementsOfModule,
  versionsOfModule,
} from "$lib/legacyArchives/jbb/manual/manualVersions";
import { manualViewNamed } from "$lib/legacyArchives/jbb/manual/manualViews";
import { modulesReadIn } from "$lib/legacyArchives/jbb/manual/manualViewReading";
import { readManualIn, readManualModulesIn } from "./manualTables";
import type { LegacyArchive } from "../../legacyArchiveRecord";

const notFound = 404;
const noSuchModule = "The export kept no manual module at this address.";

/** The office master: every module in family order; nothing before the export arrives. */
export async function loadManualMaster(
  supabase: SupabaseClient,
  archive: LegacyArchive | null,
) {
  if (archive === null) return { modules: [] };
  return { modules: await readManualModulesIn(supabase, archive) };
}

/** One module in full: its controls, its working and published text, every approved version and every acknowledgement. */
export async function loadManualModule(
  supabase: SupabaseClient,
  archive: LegacyArchive | null,
  moduleId: string,
) {
  if (archive === null) error(notFound, noSuchModule);
  const { modules, versionRows, acknowledgementRows, counts } =
    await readManualIn(supabase, archive);
  const module = modules.find((kept) => kept.moduleId === moduleId);
  if (module === undefined) error(notFound, noSuchModule);
  return {
    module,
    versions: versionsOfModule(moduleId, versionRows, counts),
    acknowledgements: acknowledgementsOfModule(moduleId, acknowledgementRows),
  };
}

/** A role view: the approved text of every module published to it, as at the export. */
export async function loadManualView(
  supabase: SupabaseClient,
  archive: LegacyArchive | null,
  viewName: string,
) {
  const view = manualViewNamed(viewName);
  if (view === null) error(notFound, `There is no view called ${viewName}.`);
  const issuedAt = archive?.exportBuiltAt ?? "";
  if (archive === null)
    return { viewKey: view.key, viewLabel: view.label, issuedAt, modules: [] };
  const modules = modulesReadIn(
    view,
    await readManualModulesIn(supabase, archive),
  );
  return { viewKey: view.key, viewLabel: view.label, issuedAt, modules };
}

/** A module's page as it reads it. */
export type ManualModulePage = Awaited<ReturnType<typeof loadManualModule>>;

/** A role view's page as it reads it. */
export type ManualViewPage = Awaited<ReturnType<typeof loadManualView>>;
