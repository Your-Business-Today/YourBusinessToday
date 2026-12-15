import { loadManualView } from "$lib/server/legacyArchives/jbb/manual/manualPages";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals, parent, params }) => {
  const { archive } = await parent();
  return loadManualView(locals.supabase, archive, params.view);
};
