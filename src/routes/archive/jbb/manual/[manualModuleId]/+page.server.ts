import { loadManualModule } from "$lib/server/legacyArchives/jbb/manual/manualPages";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals, parent, params }) => {
  const { archive } = await parent();
  return loadManualModule(locals.supabase, archive, params.manualModuleId);
};
