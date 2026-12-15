import { readProfitProjects } from "$lib/server/legacyArchives/jbb/finance/profitSummaryReader";
import { profitScopeOf } from "$lib/legacyArchives/jbb/finance/profit/profitScope";
import { profitProjectsIn } from "$lib/legacyArchives/jbb/finance/profit/profitSelection";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals, parent, url }) => {
  const { archive } = await parent();
  const scope = profitScopeOf(url.searchParams.get("scope"));
  if (archive === null) return { scope, entries: [] };
  const projects = await readProfitProjects(locals.supabase, archive);
  return { scope, entries: profitProjectsIn(scope, projects) };
};
