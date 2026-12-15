import { loadManualMaster } from "$lib/server/legacyArchives/jbb/manual/manualPages";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals, parent }) => {
  const { archive } = await parent();
  return loadManualMaster(locals.supabase, archive);
};
