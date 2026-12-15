import { loadPolicies } from "$lib/server/legacyArchives/jbb/policies/policiesPage";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals, parent, url }) => {
  const { archive } = await parent();
  return loadPolicies(locals.supabase, archive, url);
};
