import type { SupabaseClient } from "@supabase/supabase-js";
import { approachStates } from "$lib/data/approaches/approachRules";
import { approachTables } from "$lib/server/approaches/approachRecord";
import type { ProspectingCounts } from "$lib/data/prospecting/prospectingCounts";

const pickedTable = "picked_prospects";
const noEmail = "";

type CountedQuery = PromiseLike<{ count: number | null; error: unknown }>;

async function countOf(query: CountedQuery): Promise<number> {
  const { count, error } = await query;
  if (error) throw error;
  return count ?? 0;
}

function countRows(supabase: SupabaseClient, table: string) {
  return supabase.from(table).select("id", { count: "exact", head: true });
}

function countPicked(supabase: SupabaseClient) {
  return supabase
    .from(pickedTable)
    .select("company_number", { count: "exact", head: true });
}

/** The line of counts across the top of Prospecting, read in one go. */
export async function readProspectingCounts(
  supabase: SupabaseClient,
): Promise<ProspectingCounts> {
  const approaches = () => countRows(supabase, approachTables.approaches);
  const [
    pickedCount,
    emailsFoundCount,
    draftedCount,
    awaitingReviewCount,
    sentCount,
  ] = await Promise.all([
    countOf(countPicked(supabase)),
    countOf(countPicked(supabase).neq("email", noEmail)),
    countOf(approaches().neq("state", approachStates.removed)),
    countOf(approaches().eq("state", approachStates.drafted)),
    countOf(approaches().eq("state", approachStates.sent)),
  ]);
  return {
    pickedCount,
    emailsFoundCount,
    draftedCount,
    awaitingReviewCount,
    sentCount,
  };
}
